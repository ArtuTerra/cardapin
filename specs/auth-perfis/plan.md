# Technical Plan — Auth e perfis

## 1. Final stack

- **Frontend:** React + Vite + JS + Tailwind v4 — PROMPT 2
- **Backend / API:** Supabase Auth JS client — sem API própria
- **Database:** `profiles.role` — cadastro nasce `usuario`
- **Authentication:** email/senha + cadastro; confirmação de e-mail OFF em sala
- **Hosting:** Vercel — SPA
- **Dados no front:** `services/` — componente não chama Supabase direto
- **Test runner:** manual na aula (PROMPT prioriza didática; Vitest opcional)

### Discarded stacks

- **TypeScript:** PROMPT 2 pede JavaScript
- **NextAuth / Clerk:** fora do stack do curso

## 2. Data model

- **profiles** — `id`, `nome`, `role`, `created_at`. 1:1 com `auth.users`. Trigger no cadastro. Role só muda no SQL Editor.

## 3. Contracts

**Supabase (via services):**
- `entrar(email, senha)` → `signInWithPassword`
- `cadastrar(email, senha, nome)` → `signUp` + meta `nome`
- `sair()` → `signOut`
- `buscarPerfil(uid)` → `from('profiles').select().eq('id', uid).single()`

**Frontend:**
- `<AuthProvider>` — sessão, profile, loading, entrar, cadastrar, sair + `onAuthStateChange` com cleanup
- `<LoginPage>` / cadastro — formulários controlados
- `<RotaPrivada>` / `<RotaAdmin>` — `<Navigate replace />`
- Layout com `<Outlet>` + página 404

## 4. External dependencies

- **@supabase/supabase-js** — Auth. Env: `VITE_SUPABASE_URL` + `VITE_SUPABASE_PUBLISHABLE_KEY`
- **react-router-dom** — guards

## 5. Technical risks and mitigations

- **Risk:** usuário Auth sem `profiles`. **Mitigation:** trigger no schema.
- **Risk:** auto-promoção a admin. **Mitigation:** trigger `impedir_mudanca_role`.
- **Risk:** flash de rota admin. **Mitigation:** loading no AuthContext.
- **Risk:** service_role no front. **Mitigation:** só publishable key.

## 6. Build order

1. `database/schema.sql` (esta etapa)
2. Scaffold Vite JS + Tailwind v4 + env
3. `services/supabase` + `services/auth` + AuthContext
4. Login/cadastro + RotaPrivada/RotaAdmin + layout/404

## 7. Execution strategy

- [x] **Passo a passo** (PROMPT 2: uma etapa por vez, aguardar OK)

## 8. Definition of done for the plan

- [x] Alinhado ao PROMPT 2
- [x] Estratégia passo a passo
