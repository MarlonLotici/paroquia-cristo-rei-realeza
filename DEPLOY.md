# Guia de Deploy — Site da Paróquia Cristo Rei

Este projeto tem duas partes que são publicadas **separadamente**:

- **`frontend/`** (site público, Next.js) → **Netlify**
- **`backend/`** (painel administrativo, Strapi) → **Railway**

O Netlify não roda o Strapi (ele precisa de um servidor Node com armazenamento
persistente), por isso usamos o Railway só para o backend.

## 0. Pré-requisitos

- Conta no [GitHub](https://github.com) (já commitamos o código)
- Conta no [Railway](https://railway.app) (pode entrar com GitHub)
- Conta no [Netlify](https://netlify.com) (pode entrar com GitHub)

## 1. Backend no Railway

1. Em [railway.app](https://railway.app), **New Project → Deploy from GitHub repo**
   e escolha este repositório.
2. Nas configurações do serviço criado:
   - **Root Directory**: `backend`
   - Railway detecta automaticamente que é um projeto Node e roda
     `npm install`, depois `npm run build` e `npm run start`.
3. **Variáveis de ambiente** (aba *Variables*) — adicione todas as chaves de
   `backend/.env.example`, com valores **novos e únicos** (não copie do seu
   `.env` local nem reuse os mesmos segredos):
   ```
   HOST=0.0.0.0
   PORT=1337
   APP_KEYS=<4 valores separados por vírgula>
   API_TOKEN_SALT=<valor único>
   ADMIN_JWT_SECRET=<valor único>
   JWT_SECRET=<valor único>
   TRANSFER_TOKEN_SALT=<valor único>
   ENCRYPTION_KEY=<valor único>
   DATABASE_CLIENT=sqlite
   DATABASE_FILENAME=.tmp/data.db
   ```
   Para gerar cada segredo, rode localmente:
   ```bash
   node -e "console.log(require('crypto').randomBytes(16).toString('base64'))"
   ```
4. **Armazenamento persistente (muito importante):** sem isso, todo novo
   deploy apaga o banco de dados e as fotos enviadas pela secretaria. Em
   *Settings → Volumes*, crie **dois volumes** neste serviço:
   - Monte um em `/app/.tmp` (guarda o banco de dados SQLite)
   - Monte outro em `/app/public/uploads` (guarda as fotos/vídeos enviados)
5. Em *Settings → Networking*, clique em **Generate Domain** para obter uma
   URL pública, algo como `https://seu-servico.up.railway.app`. Guarde essa
   URL — ela será usada no passo 2.
6. Acesse `https://SEU-DOMINIO.up.railway.app/admin` e crie o usuário
   administrador de produção (é uma conta nova, separada da que você usa
   localmente).

## 2. Frontend no Netlify

1. Em [app.netlify.com](https://app.netlify.com), **Add new site → Import an
   existing project** e escolha este repositório no GitHub.
2. Configurações de build:
   - **Base directory**: `frontend`
   - **Build command**: `npm run build` (já vem de `frontend/netlify.toml`)
   - **Publish directory**: `.next` (idem)
3. **Variáveis de ambiente** (*Site configuration → Environment variables*):
   ```
   STRAPI_URL=https://SEU-DOMINIO.up.railway.app
   NEXT_PUBLIC_STRAPI_URL=https://SEU-DOMINIO.up.railway.app
   ```
   (use a URL do Railway do passo 1.5, sem barra `/` no final)
4. Clique em **Deploy**. Depois do primeiro build, o Netlify te dá uma URL
   pública (ex.: `https://nome-aleatorio.netlify.app`), que pode trocar por
   um domínio próprio depois em *Domain management*.

## 3. Depois do primeiro deploy

- Acesse o site publicado e confira se horários, notícias, fotos etc.
  aparecem — eles vêm do conteúdo de exemplo criado automaticamente na
  primeira vez que o backend sobe (mesmo comportamento do ambiente local).
- Entre no painel (`/admin` do domínio do Railway) e comece a substituir o
  conteúdo de exemplo pelo conteúdo real da paróquia.
- Deploys seguintes são automáticos: um `git push` na branch principal
  atualiza o Railway e o Netlify sozinhos.

## Checklist rápido

- [ ] Backend no ar no Railway, com os 2 volumes persistentes configurados
- [ ] Admin de produção criado em `/admin`
- [ ] Domínio do Railway anotado
- [ ] Frontend no ar no Netlify, com `STRAPI_URL`/`NEXT_PUBLIC_STRAPI_URL`
      apontando pro Railway
- [ ] Site publicado testado (home, horários, notícias, galeria, formulário
      de encomendar missa)
