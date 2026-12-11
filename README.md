# Santos & Santiago — site institucional

- `frontend/` — Angular 22 (páginas, visual, formulário)
- `backend/` — Python + FastAPI (`POST /api/contato` envia o formulário por e-mail)
- `docker-compose.yml` — Caddy (serve o site + HTTPS automático) e a API

## Fotos e logo

Ficam em `frontend/public/img/` (vieram do site antigo): `dupla.jpg`, `cintia.jpg`, `juliana.jpg`, `logo.png` (logo completa, fundo transparente), `emblema.png` (só o brasão, usado no topo e como ícone da aba) e `og.jpg` (imagem que aparece ao compartilhar o link). Para trocar uma foto, basta substituir o arquivo mantendo o nome.

Textos, áreas, telefone e endereço ficam todos em `frontend/src/app/data/site.ts`.

## Rodar no computador

```bash
# API
cd backend
python -m venv .venv && .venv/Scripts/pip install -r requirements.txt   # Linux/Mac: .venv/bin/pip
.venv/Scripts/uvicorn app.main:app --reload --port 8000

# Site (outro terminal)
cd frontend
npm install
npm start          # http://localhost:4200
```

No Windows, se o build reclamar de `dart.exe ENOENT`, rode com `NG_BUILD_SASS_EMBEDDED=0` (caminho de pasta longo demais).

## Publicar no servidor

```bash
git clone https://github.com/MiguelSantiago777/SantoseSantiago.git santosesantiago
cd santosesantiago
docker compose up -d --build
```

Pronto: o site responde em **http://IP-DO-SERVIDOR:8080**. Se o firewall estiver ativo: `ufw allow 8080/tcp`.

Para atualizar: `git pull && docker compose up -d --build`.

Opcional — arquivo `.env` (copie de `.env.example`): trocar a porta (`WEB_PORT`) e receber o formulário
por e-mail (`SMTP_*`). Sem ele, as mensagens do formulário aparecem em `docker compose logs api`.

### Usar o domínio santosesantiago.com (HTTPS)

Só um programa pode ocupar as portas 80/443 do servidor. Para nenhum projeto depender de outro,
quem ocupa essas portas é um **proxy de entrada neutro** (`deploy/proxy`, pasta própria em `/root/proxy`).
Cada projeto só entra na rede `proxy` e diz o próprio domínio; o certificado HTTPS sai sozinho.

1. DNS: registro **A** de `santosesantiago.com` → IP do servidor e `www` (CNAME ou A) → mesmo IP.
2. Proxy (uma vez por servidor): `docker network create proxy && cp -r deploy/proxy /root/proxy && cd /root/proxy && docker compose up -d`
3. No `.env` do site: `COMPOSE_FILE=docker-compose.yml:compose.proxy.yml` e `docker compose up -d`.

Outros cenários: servidor com nginx → `deploy/nginx-santosesantiago.conf`; servidor só com este site →
`compose.standalone.yml` (instruções dentro do arquivo).
