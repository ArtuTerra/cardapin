# Tasks — Fila da equipe

**Status:** Not Started

> Depende de `auth-perfis` e dados de `pedido-cliente`.

---

## Phase 1 — Tempo e fila

### Feature: calcular tempo de espera

- [ ] TASK-10 — 🔴 **Test: formatTempoEspera**

  Criterion: `spec.md §3 → calcula espera a partir de created_at`

  Files: `frontend/src/lib/formatTempoEspera.test.ts`

  Verify: `npx vitest run src/lib/formatTempoEspera`

  Done when: Red depois Green

  Evidence:

- [ ] TASK-11 — 🟢 **Implementar formatTempoEspera**

  Criterion: igual TASK-10

  Files: `frontend/src/lib/formatTempoEspera.ts`

  Verify: vitest

  Done when: exit 0

  Evidence:

### Feature: listar pedidos pendentes

- [ ] TASK-20 — 🔴 **Test: fila ordena por created_at asc**

  Criterion: listar pendentes com tempo

  Files: `frontend/src/hooks/useFilaPedidos.test.ts`

  Verify: vitest

  Done when: Red/Green

  Evidence:

- [ ] TASK-21 — 🟢 **FilaPedidosPage + polling**

  Criterion: lista + loading/erro + refetchInterval

  Files: `frontend/src/pages/equipe/FilaPedidosPage.tsx`

  Verify: vitest + checklist manual

  Done when: pedidos pendentes visíveis com tempo

  Evidence:

---

## Phase 2 — Ações

### Feature: ajustar quantidade e atender pedido

- [ ] TASK-30 — 🟢 **Mutations quantidade + status atendido**

  Criterion: ajustar qtd; marcar atendido

  Files: hooks + UI na fila

  Verify: mocks de update + vitest

  Done when: pedido some da fila pendente após atender

  Evidence:

### Feature: chamados

- [ ] TASK-40 — 🟢 **ChamadosPage listar + atender**

  Criterion: listar/atender chamados pendentes

  Files: `frontend/src/pages/equipe/ChamadosPage.tsx`

  Verify: mocks + UI

  Done when: chamado atendido some da lista

  Evidence:

---

## Coverage matrix

| spec §3 feature | plan contract/entity | task IDs |
|---|---|---|
| Listar pedidos pendentes + tempo | useFilaPedidos / FilaPedidosPage | TASK-20 + TASK-21 |
| Atualizar periodicamente | refetchInterval | TASK-21 |
| Ajustar quantidade | update itens_pedido | TASK-30 |
| Marcar pedido atendido | update pedidos.status | TASK-30 |
| Loading/erro fila | Query states | TASK-21 |
| Listar chamados pendentes | ChamadosPage | TASK-40 |
| Atender chamado | update chamados | TASK-40 |
| Calcular espera | formatTempoEspera | TASK-10 + TASK-11 |
| Destacar espera longa (opcional) | CSS/condicional | TASK-21 |
