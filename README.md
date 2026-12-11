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

## Publicar no servidor Linux (junto com o Tramitai)

No servidor, as portas 80/443 pertencem ao container `tramitai-web-1` (Caddy).
O site entra na rede Docker do Tramitai e o Caddy dele repassa o domínio — sem abrir portas novas.

1. **DNS**: registros **A** de `santosesantiago.com` e `www.santosesantiago.com` → IP do servidor.

2. **Descobrir a rede e o Caddyfile do Tramitai**:

   ```bash
   docker inspect tramitai-web-1 --format '{{range $k, $v := .NetworkSettings.Networks}}{{$k}}{{println}}{{end}}'
   docker inspect tramitai-web-1 --format '{{range .Mounts}}{{.Source}} -> {{.Destination}}{{println}}{{end}}'
   ```

3. **Subir o site**:

   ```bash
   git clone <repo> santosesantiago && cd santosesantiago
   cp .env.example .env
   # no .env: descomente COMPOSE_FILE e PROXY_NETWORK (use o nome da rede do passo 2)
   #          e preencha SMTP_* para receber o formulário por e-mail
   docker compose up -d --build
   ```

4. **Ensinar o Caddy do Tramitai** — acrescente ao final do Caddyfile dele:

   ```
   santosesantiago.com, www.santosesantiago.com {
   	reverse_proxy santosesantiago-site:80
   }
   ```

   e recarregue sem derrubar o Tramitai:

   ```bash
   docker exec tramitai-web-1 caddy validate --config /etc/caddy/Caddyfile
   docker exec tramitai-web-1 caddy reload --config /etc/caddy/Caddyfile
   ```

   O Caddy do Tramitai emite o HTTPS do novo domínio sozinho.

Para atualizar: `git pull && docker compose up -d --build`.

### Outros cenários

- **nginx no servidor**: use o `docker-compose.yml` puro (site em `127.0.0.1:8080`) e o arquivo `deploy/nginx-santosesantiago.conf` + `certbot --nginx`.
- **Portas 80/443 livres**: `SITE_ADDRESS="santosesantiago.com, www.santosesantiago.com"` no `.env` e
  `docker compose -f docker-compose.yml -f compose.standalone.yml up -d --build`.
