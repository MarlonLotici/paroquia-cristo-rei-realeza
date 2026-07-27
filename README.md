# Site da Paróquia Cristo Rei — Realeza/PR

Site institucional (Fase 1 / MVP) com painel administrativo para a secretaria
atualizar o conteúdo sem depender de programador.

- **`backend/`** — [Strapi 5](https://strapi.io) (CMS + painel administrativo + API).
- **`frontend/`** — [Next.js 16](https://nextjs.org) (site público, React).
- **`assets-originais/`** — imagens e vídeo originais (antes da otimização).
- **`_tools/`** — scripts utilitários (otimização de mídia, screenshots).

## Como rodar em desenvolvimento

Abra **dois terminais**:

```bash
# 1) Backend (painel + API)  ->  http://localhost:1337
cd backend
npm run develop

# 2) Frontend (site)         ->  http://localhost:3000
cd frontend
npm run dev
```

> Na primeira vez que abrir `http://localhost:1337/admin`, crie o usuário
> administrador. O backend já vem com **conteúdo de exemplo** (notícias,
> horários, capelas, textos) que a secretaria pode editar ou excluir.

O frontend lê o backend pela variável `STRAPI_URL` em `frontend/.env.local`.

## Painel administrativo (para a secretaria)

Acesse `http://localhost:1337/admin` (em produção, o endereço do Strapi).
No menu **Content Manager** ficam as seções editáveis:

| Seção | O que controla |
| --- | --- |
| **Notícia** | Notícias e avisos (aparecem na home e em /noticias) |
| **Horário de Missa** | Horários por dia e capela (faixa da home e /horarios) |
| **Capela / Comunidade** | Capelas da paróquia ("encontre a missa mais perto") |
| **Configurações do Site** | Textos do cabeçalho, redes sociais, contato |
| **História da Paróquia** | Texto e imagem da seção de história |
| **Padre Ludovico** | Homenagem ao padroeiro local |
| **Contato** | Endereço, telefone, e-mail, mapa |
| **Dízimo** | Chave PIX e dados bancários |

Depois de editar, clique em **Save** e **Publish**. O site reflete a mudança
em até ~1 minuto (revalidação automática).

## Otimização de mídia

Imagens e vídeo servidos pelo site já são comprimidos. Para reprocessar os
originais de `assets-originais/` (saída em `frontend/public/media/`):

```bash
cd _tools
node optimize-media.mjs
```

## Próximas fases (planejado)

- **Fase 2:** Agenda/Eventos, Vídeos do YouTube (automático do canal),
  Galeria de fotos, Quadro de padres, mapa das capelas.
- **Fase 3:** Pastorais, Projetos sociais, Orações, Grupos de apoio.

Plano completo do projeto:
`C:\Users\marlo\.claude\plans\verde-claro-e-dourado-cheeky-reddy.md`.

## Notas técnicas

- Tema sempre claro (branco + verde/dourado). Sem modo escuro.
- Páginas usam ISR (`revalidate = 60s`) para refletir edições sem rebuild.
- O site tem *fallbacks*: se o backend estiver fora do ar, as páginas ainda
  renderizam com imagens locais e textos padrão.
- Permissões públicas de leitura da API são concedidas automaticamente no
  `backend/src/index.js` (bootstrap).
