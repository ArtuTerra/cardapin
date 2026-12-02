# Frontend

App React + Vite + Tailwind v4 (**JavaScript**, sem TypeScript). Auth, rotas e layout da equipe ficam neste pacote. Itens, pedidos e fila ainda são stubs.

## Como rodar

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Abre em `http://localhost:5173`. Produção local: `npm run build` e `npm run preview`.

## Variáveis (`.env`)

Copie `.env.example` para `.env`. O `.env` não entra no Git.

| Variável | Onde achar |
| --- | --- |
| `VITE_SUPABASE_URL` | Supabase → Project Settings → API |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | chave pública (publishable / anon) |

Não coloque a `service_role` no frontend. Sem essas duas variáveis o app abre a mesa, e as rotas da equipe pedem para copiar o `.env.example`.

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

`vercel.json` reescreve as rotas do SPA para `/index.html`. Na Vercel, cadastre as mesmas variáveis `VITE_`.
