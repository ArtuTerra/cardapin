# Tasks — Pedido do cliente

**Status:** Not Started

> Idealmente após itens existirem (`crud-itens-cardapio`); pode usar seed.

**Verificação da aula:** manual — `cd frontend && npm run build` e o fluxo no navegador. Vitest não é obrigatório. Leitura e gravação no Supabase só em `services/`.

---

## Phase 0 — Schema

- [ ] TASK-01 — ⚙️ **SQL pedidos, itens_pedido, chamados + RLS**

  Criterion: docs/03 + docs/04 (insert anon, select equipe)

  Files: `database/schema.sql`

  Verify: revisão SQL

  Done when: policies cobrem cliente e equipe

  Evidence:

---

## Phase 1 — Cardápio e carrinho

### Feature: ver itens ativos

- [ ] TASK-10 — 🔴 **Conferir no navegador: a consulta filtra ativo=true**

  Criterion: `spec.md §3 → esconde itens inativos`

  Files: `frontend/src/services/cardapio.js`

  Verify: fluxo no navegador em `/mesa/:mesa` com item ativo e item inativo. `cd frontend && npm run build`. Vitest não é obrigatório.

  Done when: só itens ativos aparecem e o build termina com exit 0

  Evidence:

- [ ] TASK-11 — 🟢 **MesaPage + loading/erro/vazio/sucesso**

  Criterion: ver cardápio; consulta sem item ativo mostra estado vazio

  Files: `frontend/src/pages/MesaPage.jsx`, `frontend/src/services/cardapio.js`

  Verify: fluxo no navegador (loading, erro, cardápio vazio e cardápio com itens) e `cd frontend && npm run build`

  Done when: build exit 0 e a página distingue os quatro estados

  Evidence:

### Feature: carrinho local

- [ ] TASK-20 — 🔴 **Conferir no navegador: add/remove/qty no state da mesa**

  Criterion: adicionar/remover/alterar quantidades

  Files: `frontend/src/pages/MesaPage.jsx`, `frontend/src/components/Carrinho.jsx`

  Verify: fluxo no navegador no carrinho. `cd frontend && npm run build`. Vitest não é obrigatório.

  Done when: adicionar, remover e alterar quantidade funcionam; build exit 0

  Evidence:

- [ ] TASK-21 — 🟢 **Implementar CartProvider + UI**

  Criterion: igual §3 carrinho; carrinho sem itens é estado vazio

  Files: `frontend/src/pages/MesaPage.jsx`, `frontend/src/components/ItemCardapio.jsx`, `frontend/src/components/Carrinho.jsx`

  Verify: fluxo no navegador (carrinho vazio e carrinho com itens) e `cd frontend && npm run build`

  Done when: build exit 0 e o carrinho vazio aparece distinto do envio com sucesso

  Evidence:

---

## Phase 2 — Envio e chamado

### Feature: enviar pedido

- [ ] TASK-30 — 🔴 **Conferir no navegador: bloqueia carrinho vazio**

  Criterion: rejeita envio vazio

  Files: `frontend/src/services/pedidosCliente.js`

  Verify: fluxo no navegador tentando enviar sem itens. `cd frontend && npm run build`. Vitest não é obrigatório.

  Done when: o envio não ocorre com carrinho vazio; build exit 0

  Evidence:

- [ ] TASK-31 — 🟢 **Gravar pedido + confirmação**

  Criterion: grava pedidos + itens_pedido com preco_unitario via `services/`

  Files: `frontend/src/services/pedidosCliente.js`, `frontend/src/pages/MesaConfirmadaPage.jsx`

  Verify: fluxo no navegador (enviar pedido e ver confirmação) e `cd frontend && npm run build`

  Done when: build exit 0; o pedido fica gravado com `preco_unitario` e a confirmação aparece

  Evidence:

### Feature: chamar garçom

- [ ] TASK-40 — 🟢 **Gravar chamado**

  Criterion: criar chamado da mesa via `services/`; sucesso e erro ficam visíveis, distintos um do outro

  Files: `frontend/src/services/chamados.js`, `frontend/src/pages/MesaPage.jsx`, `frontend/src/pages/MesaConfirmadaPage.jsx`

  Verify: fluxo no navegador (chamar garçom com sucesso e com falha de rede) e `cd frontend && npm run build`

  Done when: build exit 0; sucesso e erro aparecem, e antes do retorno a área do chamado fica vazia

  Evidence:

---

## Coverage matrix

| spec §3 feature | plan contract/entity | task IDs |
|---|---|---|
| Ver itens ativos | `services/cardapio.js` / MesaPage | TASK-10 + TASK-11 |
| Esconder inativos | filter ativo em `services/cardapio.js` | TASK-10 + TASK-11 |
| Loading/erro/vazio/sucesso do cardápio | Query states na MesaPage | TASK-11 |
| Carrinho local | state em MesaPage + Carrinho | TASK-20 + TASK-21 |
| Estado vazio do carrinho | Carrinho | TASK-21 |
| Enviar pedido mesa | insert em `services/pedidosCliente.js` | TASK-30 + TASK-31 |
| preco_unitario congelado | itens_pedido | TASK-31 |
| Rejeitar carrinho vazio | validação no envio | TASK-30 |
| Chamar garçom | insert em `services/chamados.js` | TASK-40 |
| Confirmar chamado | MesaPage / MesaConfirmadaPage | TASK-40 |
