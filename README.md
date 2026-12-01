# Cardápio Digital

Aplicação web (React + Vite + Tailwind + Supabase) para cardápio e pedidos em restaurante — MVP de duas aulas da disciplina Desenvolvimento Front-end (Sistemas de Informação).

## Problema

Cliente e equipe dependem de papel e memória: ninguém vê com clareza há quanto tempo cada mesa espera.

## Solução (MVP)

- Cliente na mesa (sem login): vê cardápio, envia pedido, chama garçom
- Equipe (`usuario`): fila com tempo de espera, ajuste de quantidade, status
- Admin: CRUD de itens e preços

## Stack

| Camada | Tecnologia |
|--------|------------|
| Frontend | React + Vite (**JavaScript**), Tailwind v4, React Router, TanStack Query |
| Backend | Supabase (Auth, PostgreSQL, RLS) |
| Host | Vercel (Root Directory = `frontend`) |
| Qualidade UI | skill `/impeccable` + `docs/design.md` |

## Estrutura

```text
docs/       # contexto de produto (visão → arquitetura)
specs/      # SDD: intent / spec / plan / tasks por feature
frontend/   # app React (Vite JS + Tailwind v4; auth e rotas na sequência)
database/   # SQL schema, RLS, seed
```

Comece por [`docs/CONTEXTO.md`](docs/CONTEXTO.md) e [`specs/INDEX.md`](specs/INDEX.md).

## Specs (ordem sugerida)

1. `auth-perfis` — login + perfis  
2. `crud-itens-cardapio` — CRUD admin  
3. `pedido-cliente` — cardápio/pedido/chamado  
4. `fila-equipe` — fila e atendimento  

Skill SDD do projeto: `.cursor/skills/sdd-criar-specs/`.

## Fora do escopo

Entregas, PWA, pagamento online, avaliações, relatórios.

## Origem

Ideias dos alunos Arthur e colegas, em aula.
