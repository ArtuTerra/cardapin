# Specs Index — Cardápio Digital

## Shared decisions

| Decision | Value | Rationale (1 line) | First decided in |
|----------|-------|--------------------|------------------|
| Database | PostgreSQL no Supabase | RLS + SQL alinhados ao curso | `auth-perfis` |
| Auth | Supabase Auth + `profiles.role` (`admin` \| `usuario`) | Cadastro nasce `usuario`; admin via SQL | `auth-perfis` |
| Language (code) | JavaScript (sem TypeScript) | PROMPT 2 da disciplina | `auth-perfis` |
| Hosting | Vercel (root `frontend` + rewrite SPA) | Deploy Vite | `auth-perfis` |
| Language(s) | pt-BR | Turma / produto local | `auth-perfis` |
| UI | React + Vite + Tailwind v4 (`@tailwindcss/vite`) | Stack da disciplina | `auth-perfis` |
| Env key | `VITE_SUPABASE_PUBLISHABLE_KEY` | Só chave pública; nunca service_role | `auth-perfis` |
| Data access | `services/` + throw on error | Componente não chama Supabase direto | `auth-perfis` |
| RLS helper | `is_admin()` SECURITY DEFINER | Policies sem recursão | `auth-perfis` |
| Server state | TanStack Query | Loading/erro/cache já ensinado | `pedido-cliente` |
| Pedido anônimo | INSERT permitido via RLS anon | Cliente na mesa sem cadastro | `pedido-cliente` |
| Tempo de espera | `now() - pedidos.created_at` no client | Sem job de backend | `fila-equipe` |

## Specs

| Slug | Vision (1 line) | Status | Key stack | Related specs |
|------|-----------------|--------|-----------|---------------|
| `auth-perfis` | Login da equipe/admin com perfil em `profiles` | not started | React + Supabase Auth | `crud-itens-cardapio`, `fila-equipe` |
| `crud-itens-cardapio` | Admin gerencia itens e preços do cardápio | not started | React + Supabase + RLS | `auth-perfis`, `pedido-cliente` |
| `pedido-cliente` | Cliente vê cardápio, pede e chama garçom sem login | not started | React + TanStack Query | `crud-itens-cardapio`, `fila-equipe` |
| `fila-equipe` | Equipe prioriza pedidos/chamados pelo tempo de espera | not started | React + Supabase | `auth-perfis`, `pedido-cliente` |
