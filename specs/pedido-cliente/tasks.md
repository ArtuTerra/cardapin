# Tasks — Pedido do cliente

**Status:** Not Started

> Idealmente após itens existirem (`crud-itens-cardapio`); pode usar seed.

---

## Phase 0 — Schema

- [ ] TASK-01 — ⚙️ **SQL pedidos, itens_pedido, chamados + RLS**

  Criterion: docs/03 + docs/04 (insert anon, select equipe)

  Files: `database/003_pedidos.sql`, `database/004_chamados.sql`

  Verify: revisão SQL

  Done when: policies cobrem cliente e equipe

  Evidence:

---

## Phase 1 — Cardápio e carrinho

### Feature: ver itens ativos

- [ ] TASK-10 — 🔴 **Test: query filtra ativo=true**

  Criterion: `spec.md §3 → esconde itens inativos`

  Files: `frontend/src/hooks/useCardapio.test.ts`

  Verify: `npx vitest run src/hooks/useCardapio`

  Done when: Red

  Evidence:

- [ ] TASK-11 — 🟢 **CardapioPage + loading/erro**

  Criterion: ver cardápio

  Files: `frontend/src/pages/mesa/CardapioPage.tsx`

  Verify: vitest + smoke visual

  Done when: exit 0

  Evidence:

### Feature: carrinho local

- [ ] TASK-20 — 🔴 **Test: add/remove/qty no CartProvider**

  Criterion: adicionar/remover/alterar quantidades

  Files: `frontend/src/contexts/cart.test.ts`

  Verify: `npx vitest run src/contexts/cart`

  Done when: Red → depois Green em TASK-21

  Evidence:

- [ ] TASK-21 — 🟢 **Implementar CartProvider + UI**

  Criterion: igual §3 carrinho

  Files: `CartContext.tsx`, componentes de carrinho

  Verify: vitest cart

  Done when: exit 0

  Evidence:

---

## Phase 2 — Envio e chamado

### Feature: enviar pedido

- [ ] TASK-30 — 🔴 **Test: bloqueia carrinho vazio**

  Criterion: rejeita envio vazio

  Files: `frontend/src/lib/enviarPedido.test.ts`

  Verify: vitest

  Done when: Red/Green conforme implementação

  Evidence:

- [ ] TASK-31 — 🟢 **Mutation enviar pedido + confirmação**

  Criterion: grava pedidos + itens_pedido com preco_unitario

  Files: hooks + `ConfirmacaoPage.tsx`

  Verify: teste com mock supabase

  Done when: exit 0

  Evidence:

### Feature: chamar garçom

- [ ] TASK-40 — 🟢 **Mutation chamado**

  Criterion: criar chamado da mesa

  Files: `useChamarGarcom.ts` + botão na confirmação/cardápio

  Verify: mock insert + UI feedback

  Done when: sucesso e erro cobertos

  Evidence:

---

## Coverage matrix

| spec §3 feature | plan contract/entity | task IDs |
|---|---|---|
| Ver itens ativos | useCardapio / CardapioPage | TASK-10 + TASK-11 |
| Esconder inativos | filter ativo | TASK-10 + TASK-11 |
| Loading/erro cardápio | Query states | TASK-11 |
| Carrinho local | CartProvider | TASK-20 + TASK-21 |
| Enviar pedido mesa | insert pedidos/itens | TASK-30 + TASK-31 |
| preco_unitario congelado | itens_pedido | TASK-31 |
| Rejeitar carrinho vazio | validação | TASK-30 |
| Chamar garçom | insert chamados | TASK-40 |
| Confirmar chamado | UI feedback | TASK-40 |
