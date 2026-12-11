import logging
import smtplib
import ssl
from email.message import EmailMessage
from email.utils import formataddr

from .config import settings

log = logging.getLogger("contato")


def send_contact_email(*, name: str, phone: str, email: str | None, area: str, message: str) -> None:
    """Envia a mensagem do formulário para o e-mail do escritório."""
    body = (
        "Nova mensagem recebida pelo site santosesantiago.com\n\n"
        f"Nome: {name}\n"
        f"Telefone/WhatsApp: {phone}\n"
        f"E-mail: {email or '—'}\n"
        f"Assunto: {area or '—'}\n\n"
        f"Mensagem:\n{message}\n"
    )

    if not settings.email_enabled:
        # Sem SMTP configurado: registra no log para não perder o contato.
        log.warning("SMTP não configurado — mensagem registrada apenas no log:\n%s", body)
        return

    msg = EmailMessage()
    msg["Subject"] = f"Contato pelo site — {name}" + (f" ({area})" if area else "")
    msg["From"] = formataddr(("Site Santos & Santiago", settings.smtp_from))
    msg["To"] = settings.contact_to
    if email:
        msg["Reply-To"] = email
    msg.set_content(body)

    context = ssl.create_default_context()
    if settings.smtp_ssl:
        with smtplib.SMTP_SSL(settings.smtp_host, settings.smtp_port, context=context, timeout=20) as s:
            if settings.smtp_user:
                s.login(settings.smtp_user, settings.smtp_password)
            s.send_message(msg)
    else:
        with smtplib.SMTP(settings.smtp_host, settings.smtp_port, timeout=20) as s:
            s.starttls(context=context)
            if settings.smtp_user:
                s.login(settings.smtp_user, settings.smtp_password)
            s.send_message(msg)
    log.info("Contato enviado por e-mail: %s", name)
