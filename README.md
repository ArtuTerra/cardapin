# CardapIn

**Demo:** [cardapin.arthur-terra.workers.dev](https://cardapin.arthur-terra.workers.dev)

Cardápio digital para restaurante, feito em aula: o cliente pede pela mesa e a equipe acompanha a fila de pedidos.

## O problema

Em muitos restaurantes, cliente e equipe dependem de papel e memória, e ninguém sabe direito há quanto tempo cada mesa está esperando.

## O que faz

- **Cliente na mesa, sem login:** vê o cardápio, faz o pedido e chama o garçom (`/mesa/:n`).
- **Equipe:** acompanha a fila de pedidos com o tempo de espera e os chamados de cada mesa (`/equipe`, `/equipe/chamados`).
- **Admin:** cadastra e edita itens e preços do cardápio (`/admin/itens`).

## Stack

- **Front:** React + Vite (JavaScript), Tailwind v4, React Router e TanStack Query.
- **Back:** Supabase (Auth, PostgreSQL e RLS).

## Como rodar

```bash
git clone https://github.com/ArtuTerra/cardapin.git
cd cardapin/frontend
npm install
cp .env.example .env
```

1. No `.env`, preencha `VITE_SUPABASE_URL` e `VITE_SUPABASE_PUBLISHABLE_KEY` com os dados do seu projeto Supabase.
2. No SQL Editor do Supabase, rode `database/schema.sql`.
3. Desligue o *Confirm email* no Auth, cadastre-se em `/login` e promova seu usuário a admin com o SQL do cabeçalho de `database/schema.sql`.
4. `npm run dev`

## Status

Fiz o projeto em duas aulas de Desenvolvimento Front-end (Sistemas de Informação, Univale), a partir de ideias minhas e dos colegas. Prints: em breve. Usei IA como apoio e deixei o processo documentado em `docs/`.

Ficaram de fora, por enquanto: entregas, PWA, pagamento online, avaliações e relatórios.
