import logging
import time
from collections import defaultdict, deque

from fastapi import FastAPI, HTTPException, Request
from fastapi.concurrency import run_in_threadpool
from pydantic import BaseModel, EmailStr, Field, field_validator

from .config import settings
from .mailer import send_contact_email

logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(name)s: %(message)s")
log = logging.getLogger("api")

app = FastAPI(title="Santos & Santiago API", docs_url=None, redoc_url=None, openapi_url=None)

_hits: dict[str, deque[float]] = defaultdict(deque)


def _client_ip(request: Request) -> str:
    fwd = request.headers.get("x-forwarded-for")
    if fwd:
        return fwd.split(",")[0].strip()
    return request.client.host if request.client else "unknown"


def _rate_limited(ip: str) -> bool:
    now = time.time()
    q = _hits[ip]
    while q and now - q[0] > 3600:
        q.popleft()
    if len(q) >= settings.rate_limit_per_hour:
        return True
    q.append(now)
    return False


class ContactIn(BaseModel):
    name: str = Field(min_length=3, max_length=120)
    phone: str = Field(min_length=8, max_length=20, pattern=r"^[\d\s()+-]+$")
    email: EmailStr | None = None
    area: str = Field(default="", max_length=80)
    message: str = Field(min_length=10, max_length=4000)
    consent: bool
    website: str = ""  # honeypot

    @field_validator("email", mode="before")
    @classmethod
    def empty_email_is_none(cls, v):
        return v or None

    @field_validator("name", "area", "message")
    @classmethod
    def strip(cls, v: str) -> str:
        return v.strip()


@app.get("/api/health")
def health():
    return {"status": "ok"}


@app.post("/api/contato", status_code=202)
async def contato(data: ContactIn, request: Request):
    if data.website:
        # Bot preencheu o campo invisível: finge sucesso e descarta.
        return {"ok": True}
    if not data.consent:
        raise HTTPException(422, "Consentimento obrigatório.")
    if _rate_limited(_client_ip(request)):
        raise HTTPException(429, "Muitas mensagens. Tente novamente mais tarde.")
    try:
        await run_in_threadpool(
            send_contact_email,
            name=data.name,
            phone=data.phone,
            email=data.email,
            area=data.area,
            message=data.message,
        )
    except Exception:
        log.exception("Falha ao enviar e-mail de contato")
        raise HTTPException(502, "Não foi possível enviar a mensagem agora.")
    return {"ok": True}
