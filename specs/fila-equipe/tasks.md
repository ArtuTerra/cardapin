# Tasks — Fila da equipe

**Status:** Not Started

> Depende de `auth-perfis` (`RotaPrivada`) e dados de `pedido-cliente`.

**Verificação da aula:** manual — `cd frontend && npm run build` e o fluxo no navegador. Vitest não é obrigatório. Leitura e gravação no Supabase só em `services/`.

---

## Phase 1 — Tempo e fila

### Feature: calcular tempo de espera

- [ ] TASK-10 — 🔴 **Conferir no navegador: formatTempoEspera**

  Criterion: `spec.md §3 → calcula espera a partir de created_at`

  Files: `frontend/src/pages/EquipePage.jsx`

  Verify: fluxo no navegador com um pedido pendente (tempo legível). `cd frontend && npm run build`. Vitest não é obrigatório.

  Done when: a espera aparece a partir de `created_at` e o build termina com exit 0

  Evidence:

- [ ] TASK-11 — 🟢 **Implementar formatTempoEspera**

  Criterion: igual TASK-10; sem pendência não há tempo a exibir (estado vazio)

  Files: `frontend/src/pages/EquipePage.jsx`, `frontend/src/pages/ChamadosPage.jsx`

  Verify: fluxo no navegador (fila com pedido e fila sem pedido) e `cd frontend && npm run build`

  Done when: build exit 0; o texto de espera some quando não há pendência

  Evidence:

### Feature: listar pedidos pendentes

- [ ] TASK-20 — 🔴 **Conferir no navegador: a fila ordena por created_at asc**

  Criterion: listar pendentes com tempo

  Files: `frontend/src/services/fila.js`

  Verify: fluxo no navegador em `/equipe` com dois pedidos pendentes. `cd frontend && npm run build`. Vitest não é obrigatório.

  Done when: o mais antigo aparece primeiro e os dados vêm de `services/fila.js`; build exit 0

  Evidence:

- [ ] TASK-21 — 🟢 **EquipePage + polling**

  Criterion: lista + loading, erro, vazio e sucesso + refetchInterval

  Files: `frontend/src/pages/EquipePage.jsx`, `frontend/src/components/CartaoPedido.jsx`, `frontend/src/services/fila.js`

  Verify: fluxo no navegador (loading, erro, fila vazia e fila com pedidos) e `cd frontend && npm run build`

  Done when: pedidos pendentes visíveis com tempo; fila sem pendência mostra estado vazio; build exit 0

  Evidence:

---

## Phase 2 — Ações

### Feature: ajustar quantidade e atender pedido

- [ ] TASK-30 — 🟢 **Gravar quantidade + status atendido**

  Criterion: ajustar qtd; marcar atendido; ambas via `services/`

  Files: `frontend/src/pages/EquipePage.jsx`, `frontend/src/services/fila.js`

  Verify: fluxo no navegador (alterar quantidade e marcar atendido) e `cd frontend && npm run build`

  Done when: o pedido some da fila pendente após atender; build exit 0

  Evidence:

### Feature: chamados

- [ ] TASK-40 — 🟢 **ChamadosPage listar + atender**

  Criterion: listar/atender chamados pendentes via `services/`; consulta sem pendência é estado vazio

  Files: `frontend/src/pages/ChamadosPage.jsx`, `frontend/src/components/CartaoChamado.jsx`, `frontend/src/services/fila.js`

  Verify: fluxo no navegador (lista vazia, lista com chamado e marcar atendido) e `cd frontend && npm run build`

  Done when: chamado atendido some da lista; lista sem pendência mostra estado vazio; build exit 0

  Evidence:

---

## Coverage matrix

| spec §3 feature | plan contract/entity | task IDs |
|---|---|---|
| Listar pedidos pendentes + tempo | `services/fila.js` / EquipePage | TASK-20 + TASK-21 |
| Atualizar periodicamente | refetchInterval | TASK-21 |
| Ajustar quantidade | update em `services/fila.js` | TASK-30 |
| Marcar pedido atendido | update `pedidos.status` em `services/fila.js` | TASK-30 |
| Loading/erro/vazio/sucesso da fila | Query states na EquipePage | TASK-21 |
| Listar chamados pendentes | `services/fila.js` / ChamadosPage | TASK-40 |
| Estado vazio dos chamados | ChamadosPage | TASK-40 |
| Atender chamado | update em `services/fila.js` | TASK-40 |
| Calcular espera | textoEspera na EquipePage e na ChamadosPage | TASK-10 + TASK-11 |
| Estado vazio do tempo | fila sem pendência | TASK-11 + TASK-21 |
| Destacar espera longa (opcional) | CSS/condicional | TASK-21 |
