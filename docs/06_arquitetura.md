# 6. Arquitetura

Alinhado ao [PROMPT 2](PROMPT_2_Especificacao_Tecnica_React_Supabase.md).

## Stack (não trocar sem perguntar)

| Camada | Escolha | Por quê |
|--------|---------|---------|
| UI | React + Vite, **JavaScript** (sem TS), Tailwind v4 (`@tailwindcss/vite`) | Disciplina |
| Rotas | `react-router-dom` | Já conhecido; `RotaPrivada` / `RotaAdmin` |
| Estado remoto | TanStack Query (`retry: 1`, `invalidateQueries`) | Loading/erro/cache |
| Estado de sessão | `AuthContext` | Sessão + perfil + entrar/cadastrar/sair |
| Acesso a dados | `services/` (componente **não** chama Supabase direto) | Erro com `if (error) throw error` |
| BaaS | Supabase Auth + Postgres + RLS | Sem backend próprio |
| Host | Vercel (Root Directory = `frontend`) | Deploy SPA + `vercel.json` rewrite |
| Repo | GitHub | Entrega |

**Não usar:** Redux, libs de componentes prontos, axios, backend próprio.

## Pastas do repositório

```text
CardapioDigital/
├── docs/
├── specs/
├── database/
│   └── schema.sql
└── frontend/
    └── src/
        ├── components/
        ├── pages/
        ├── contexts/
        ├── services/
        ├── routes/
        ├── App.jsx
        └── main.jsx
```

## Fluxo de dados

```text
Cliente (anon) ──► Supabase ──► pedidos / itens_pedido / chamados
                      ▲
Admin/Equipe (JWT) ───┘  profiles + CRUD + fila (RLS)
```

## Ordem das aulas

- **Segunda:** banco, auth, rotas e layout  
- **Quarta:** CRUD, estados UI, Impeccable, GitHub e Vercel  

## Env (frontend)

```env
VITE_SUPABASE_URL=
VITE_SUPABASE_PUBLISHABLE_KEY=
```
