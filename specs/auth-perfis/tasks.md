# Tasks — Auth e perfis

**Status:** Not Started (só o scaffold da TASK-01 está feito)

**Verificação da aula:** manual — `cd frontend && npm run build` e o fluxo no navegador. Vitest não é obrigatório. Acesso ao Supabase só em `services/`. Papel em `profiles.role`. Rotas: `RotaPrivada` e `RotaAdmin`.

---

## Phase 0 — Setup

- [x] TASK-01 — ⚙️ **Scaffold Vite React JS + Tailwind v4 em `frontend/`**

  Criterion: app sobe localmente, em JavaScript, com Tailwind v4 e as pastas do PROMPT 2

  Files: `frontend/package.json`, `frontend/vite.config.js`, `frontend/src/main.jsx`, `frontend/src/App.jsx`, `frontend/.env.example`

  Verify: `cd frontend && npm run build`

  Done when: build exit 0; pastas `components/`, `pages/`, `contexts/`, `services/`, `routes/` existem; `.env.example` tem as duas vars `VITE_`

  Evidence: `npm run build` com exit 0 (2026-11-30). Sem auth, rotas ou CRUD nesta etapa.

- [ ] TASK-02 — ⚙️ **Instalar deps (router, supabase, query)**

  Criterion: dependências do plan disponíveis em JavaScript

  Files: `frontend/package.json`

  Verify: `cd frontend && npm run build`

  Done when: `react-router-dom`, `@supabase/supabase-js` e `@tanstack/react-query` estão no `package.json` e o build termina com exit 0. Vitest não entra como dependência obrigatória.

  Evidence:

- [ ] TASK-03 — ⚙️ **SQL `profiles` + RLS + seed em `database/`**

  Criterion: docs/03 + docs/04 refletidos em SQL; `profiles.role` com `admin` | `usuario`

  Files: `database/001_profiles.sql`, `database/seed.sql`

  Verify: revisão do SQL (e apply no Supabase na aula)

  Done when: arquivo cria tabela, trigger/policies e seed admin/usuario

  Evidence:

---

## Phase 1 — Sessão e login

### Feature: autenticar com email/senha

- [ ] TASK-10 — 🔴 **Conferir no navegador: entrar chama o Supabase e expõe a sessão**

  Criterion: `spec.md §3 → O usuário pode autenticar com email e senha`

  Files: `frontend/src/services/auth.js`, `frontend/src/contexts/AuthContext.jsx`

  Verify: fluxo no navegador (login válido). `cd frontend && npm run build`. Vitest não é obrigatório.

  Done when: a sessão aparece após o login e o build termina com exit 0

  Evidence:

- [ ] TASK-11 — 🟢 **Implementar AuthProvider + LoginPage**

  Criterion: igual TASK-10 + erro de credencial; o componente não chama o Supabase direto

  Files: `frontend/src/services/supabase.js`, `frontend/src/services/auth.js`, `frontend/src/contexts/AuthContext.jsx`, `frontend/src/pages/LoginPage.jsx`

  Verify: fluxo no navegador (credencial válida e inválida) e `cd frontend && npm run build`

  Done when: build exit 0; a UI mostra erro quando a credencial falha; `AuthContext` lê o perfil por `services/`

  Evidence:

### Feature: carregar perfil e proteger rotas

- [ ] TASK-20 — 🔴 **Conferir no navegador: RotaAdmin bloqueia quem não é admin**

  Criterion: `spec.md §3 → bloqueia /admin/* se role não for admin`

  Files: `frontend/src/routes/RotaAdmin.jsx`

  Verify: fluxo no navegador com `usuario` e com `admin`. `cd frontend && npm run build`. Vitest não é obrigatório.

  Done when: quem tem `profiles.role` diferente de `admin` não permanece em `/admin/*`; build exit 0

  Evidence:

- [ ] TASK-21 — 🟢 **Implementar RotaPrivada + RotaAdmin + logout**

  Criterion: §3 rotas + logout

  Files: `frontend/src/routes/RotaPrivada.jsx`, `frontend/src/routes/RotaAdmin.jsx`, `frontend/src/App.jsx`

  Verify: fluxo no navegador (`/equipe` sem sessão, `/admin` sem admin, logout) e `cd frontend && npm run build`

  Done when: build exit 0 e os três fluxos seguem a spec

  Evidence:

---

## Coverage matrix

| spec §3 feature | plan contract/entity | task IDs |
|---|---|---|
| Autenticar email/senha | `services/auth.js` `entrar` / LoginPage | TASK-10 + TASK-11 |
| Erro de credenciais | LoginPage | TASK-11 |
| Logout | `services/auth.js` `sair` | TASK-21 |
| Carregar `profiles.role` | profiles + AuthProvider via `services/` | TASK-11 |
| Bloquear `/admin/*` | RotaAdmin | TASK-20 + TASK-21 |
| Bloquear `/equipe/*` sem sessão | RotaPrivada | TASK-21 |
| Restaurar sessão | `getSession` / onAuthStateChange | TASK-11 |
| Loading de sessão | AuthProvider | TASK-11 |

---

## Execution rules

1. Evidence antes do `[x]`.
2. Uma task por vez.
3. Buraco na spec → atualizar artifacts antes do código.
