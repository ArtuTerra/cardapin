# Frontend

App React + Vite + Tailwind v4 (**JavaScript**, sem TypeScript).

Scaffold desta etapa: o app sobe e o Tailwind gera CSS. Ainda não há login, rotas, Supabase nem CRUD.

## Pastas (`src/`)

```text
components/   pedaços de tela reutilizáveis
pages/        uma tela por arquivo
contexts/     estado compartilhado (sessão)
services/     única camada que fala com o Supabase
routes/       RotaPrivada e RotaAdmin
App.jsx       componente raiz
main.jsx      liga o React na div#root
```

## Variáveis

Copie `.env.example` para `.env` e preencha com a URL e a chave **pública** do Supabase (`VITE_SUPABASE_URL` e `VITE_SUPABASE_PUBLISHABLE_KEY`). A `service_role` não entra no frontend.

## Scripts (terminal do VS Code / Cursor)

```bash
cd frontend
npm install
npm run dev
```

Abre em `http://localhost:5173`. Para conferir o build de produção: `npm run build`.
