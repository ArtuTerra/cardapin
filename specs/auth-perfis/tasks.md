# Tasks — Auth e perfis

**Status:** Not Started

---

## Phase 0 — Setup

- [ ] TASK-01 — ⚙️ **Scaffold Vite React+TS+Tailwind em `frontend/`**

  Criterion: app sobe localmente

  Files: `frontend/package.json`, `frontend/vite.config.ts`, `frontend/src/main.tsx`

  Verify: `cd frontend && npm run build`

  Done when: build exit 0

  Evidence:

- [ ] TASK-02 — ⚙️ **Instalar deps (router, supabase, query, vitest)**

  Criterion: dependências do plan disponíveis

  Files: `frontend/package.json`

  Verify: `cd frontend && npx vitest run` (smoke ou “no tests”)

  Done when: Vitest executa sem erro de config

  Evidence:

- [ ] TASK-03 — ⚙️ **SQL `profiles` + RLS + seed em `database/`**

  Criterion: docs/03 + docs/04 refletidos em SQL

  Files: `database/001_profiles.sql`, `database/seed.sql`

  Verify: revisão do SQL (e apply no Supabase na aula)

  Done when: arquivo cria tabela, trigger/policies e seed admin/usuario

  Evidence:

---

## Phase 1 — Sessão e login

### Feature: autenticar com email/senha

- [ ] TASK-10 — 🔴 **Test: signIn chama Supabase e expõe sessão**

  Criterion: `spec.md §3 → O usuário pode autenticar com email e senha`

  Files: `frontend/src/contexts/auth.test.ts` (ou equivalente)

  Verify: `npx vitest run src/contexts/auth`

  Done when: falha por implementação ausente

  Evidence:

- [ ] TASK-11 — 🟢 **Implementar AuthProvider + LoginPage**

  Criterion: igual TASK-10 + erro de credencial

  Files: `frontend/src/lib/supabase.ts`, `frontend/src/contexts/AuthContext.tsx`, `frontend/src/pages/LoginPage.tsx`

  Verify: `npx vitest run src/contexts/auth`

  Done when: testes verdes; UI mostra erro em falha

  Evidence:

### Feature: carregar perfil e proteger rotas

- [ ] TASK-20 — 🔴 **Test: AdminRoute bloqueia não-admin**

  Criterion: `spec.md §3 → bloqueia /admin/* se não for admin`

  Files: `frontend/src/routes/AdminRoute.test.tsx`

  Verify: `npx vitest run src/routes/AdminRoute`

  Done when: Red pelo guard ausente

  Evidence:

- [ ] TASK-21 — 🟢 **Implementar ProtectedRoute + AdminRoute + logout**

  Criterion: §3 rotas + logout

  Files: `frontend/src/routes/*.tsx`, `frontend/src/App.tsx`

  Verify: `npx vitest run src/routes`

  Done when: exit 0

  Evidence:

---

## Coverage matrix

| spec §3 feature | plan contract/entity | task IDs |
|---|---|---|
| Autenticar email/senha | `signInWithPassword` / LoginPage | TASK-10 + TASK-11 |
| Erro de credenciais | LoginPage | TASK-11 |
| Logout | `signOut` | TASK-21 |
| Carregar `profiles.perfil` | profiles + AuthProvider | TASK-11 |
| Bloquear `/admin/*` | AdminRoute | TASK-20 + TASK-21 |
| Bloquear `/equipe/*` sem sessão | ProtectedRoute | TASK-21 |
| Restaurar sessão | `getSession` / onAuthStateChange | TASK-11 |
| Loading de sessão | AuthProvider | TASK-11 |

---

## Execution rules

1. Evidence antes do `[x]`.
2. Uma task por vez.
3. Buraco na spec → atualizar artifacts antes do código.
