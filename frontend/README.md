# Frontend

App React + Vite + Tailwind v4 (**JavaScript**, sem TypeScript). Mesa, login, fila e CRUD do cardápio ficam neste pacote.

## Como rodar

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

O Vite imprime a URL no terminal. Para ver o build: `npm run build` e `npm run preview`.

## Variáveis (`.env`)

Copie `.env.example` para `.env`. O `.env` não entra no Git.

O Vite grava as variáveis no JavaScript no momento do build. No host, defina as mesmas duas antes de publicar. São públicas (vão para o browser). Não coloque `service_role`, senha ou outro segredo.

| Variável | Onde achar |
| --- | --- |
| `VITE_SUPABASE_URL` | Supabase → Project Settings → API |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | chave pública (publishable / anon) |

Sem essas duas variáveis a mesa não carrega o cardápio, e as rotas da equipe pedem para copiar o `.env.example`.

No Supabase, deixe **Confirm email** desligado (Authentication → Providers → Email). Com a confirmação ligada, o cadastro não devolve sessão e o login explica isso na tela.

O perfil nasce em `profiles` quando `database/schema.sql` já rodou. Sem o schema, a rota admin avisa para conferir o SQL.

## Rotas

| Caminho | Quem entra |
| --- | --- |
| `/` | redireciona para `/mesa/1` |
| `/login` | público — entrar ou cadastrar |
| `/mesa/:mesa` | público |
| `/mesa/:mesa/confirmado` | público |
| `/equipe` | sessão (`usuario` ou `admin`) |
| `/equipe/chamados` | sessão |
| `/admin/itens` | só `admin` |
| `/admin/itens/novo` | só `admin` |
| `/admin/itens/:id` | só `admin` |
| qualquer outra | página não encontrada |

Sem sessão, `/equipe` e `/admin/*` vão para `/login?next=` com o caminho pedido. Quem não é admin e abre o cardápio volta para `/equipe`.

## Deploy

Diretório do app: `frontend`. O build gera `frontend/dist`.

- **Cloudflare Workers** (demo): worker `cardapin-v1`, root `/frontend`. O `wrangler.jsonc` serve `./dist` e trata rota desconhecida como SPA (`not_found_handling: single-page-application`). Não há script `main`. Não use `public/_redirects`: no Workers Builds isso entra em loop (código 100324).

```bash
cd frontend
npm run build
npx wrangler deploy
```

- **Vercel (aula):** Root Directory = `frontend`, preset Vite. `vercel.json` reescreve as rotas do SPA para `/index.html`.

Nos dois, cadastre só `VITE_SUPABASE_URL` e `VITE_SUPABASE_PUBLISHABLE_KEY` antes do build.

Depois do deploy, no Auth do Supabase, troque **Site URL** e **Redirect URLs** para a origem publicada (o endereço do site, com `https`). Sem isso, um link de e-mail do Auth continua apontando para o endereço antigo do painel.
