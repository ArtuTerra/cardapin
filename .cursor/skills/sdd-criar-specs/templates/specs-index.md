# Specs Index — Cardápio Digital

## Shared decisions

| Decision | Value | Rationale (1 line) | First decided in |
|----------|-------|--------------------|------------------|
| Database | PostgreSQL no Supabase | RLS + Auth no mesmo BaaS do curso | `auth-perfis` |
| Auth | Supabase Auth + `profiles` | Login só para admin/usuario | `auth-perfis` |
| Test runner | Vitest | Padrão Vite/TS | `auth-perfis` |
| Hosting | Vercel | Deploy SPA Vite | `auth-perfis` |
| Language(s) | pt-BR | Turma SI / front-end | `auth-perfis` |
| UI | React + Vite + Tailwind | Stack da disciplina | `auth-perfis` |
| Server state | TanStack Query | Loading/erro/cache já ensinado | `pedido-cliente` |

## Specs

| Slug | Vision (1 line) | Status | Key stack | Related specs |
|------|-----------------|--------|-----------|---------------|
| `[slug]` | [...] | not started | React + Supabase | — |
