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

### Usar o domínio santosesantiago.com (sem :8080 e com HTTPS)

Navegadores sempre acessam um domínio pelas portas 80/443, que no servidor são do Caddy do Tramitai.
Então é ele que precisa saber do domínio novo — uma vez só:

1. DNS: registros **A** de `santosesantiago.com` e `www` → IP do servidor.
2. No `.env` do site, descomente `COMPOSE_FILE` e `PROXY_NETWORK` e rode `docker compose up -d`.
3. Acrescente ao Caddyfile do Tramitai e recarregue:

   ```bash
   cat >> /root/tramitai/infra/caddy/Caddyfile <<'CADDY'

   santosesantiago.com, www.santosesantiago.com {
   	reverse_proxy santosesantiago-site:80
   }
   CADDY
   docker exec tramitai-web-1 caddy reload --config /etc/caddy/Caddyfile --adapter caddyfile
   ```

Outros cenários: servidor com nginx → `deploy/nginx-santosesantiago.conf`; portas 80/443 livres →
`compose.standalone.yml` (instruções dentro do arquivo).
