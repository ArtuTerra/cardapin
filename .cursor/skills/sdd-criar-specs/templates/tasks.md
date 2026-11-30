# Tasks — [Nome da feature]

**Status:** Not Started

> Not Started · In Progress · Completed (só com Evidence PASS + matrix sem órfãos).

---

## Conventions

- `[ ]` pendente / `[x]` feito com evidência
- ⚙️ Setup · 🔴 Red · 🟢 Green · 🔵 Refactor · 🔗 Integration
- IDs estáveis `TASK-XX`
- Campos: Criterion, Files, Verify, Done when, Evidence

---

## Phase 0 — Setup e runner

- [ ] TASK-01 — ⚙️ **Instalar/confirmar Vitest** — Verify: `npm test` (ou `npx vitest run`). Done when: exit 0 (smoke). Evidence: [...]
- [ ] TASK-02 — ⚙️ **Estrutura de pastas do módulo** — Files: `frontend/src/...`. Verify: paths existem. Evidence: [...]

---

## Phase 1 — [Primeiro módulo do plan]

### Feature: [texto literal de spec §3]

- [ ] TASK-10 — 🔴 **Test: [...]**

  Criterion: `spec.md §3 → "O usuário pode [...]"`

  Files: `frontend/src/.../*.test.ts`

  Verify: `npx vitest run <arquivo>`

  Done when: falha pelo comportamento ausente (não por import/config)

  Evidence: [...]

- [ ] TASK-11 — 🟢 **Implementar [...]**

  Criterion: igual ao TASK-10

  Files: implementação + teste

  Verify: `npx vitest run <arquivo>`

  Done when: exit 0 sem comportamento extra

  Evidence: [...]

---

## Coverage matrix

| spec §3 feature | plan contract/entity | task IDs |
|---|---|---|
| [...] | [...] | TASK-10 + TASK-11 |

---

## Execution rules

1. Status sobe só com evidência.
2. Uma task por vez.
3. Falhou Verify → permanece In Progress; corrigir e revalidar.
4. Ambiguity na spec → atualizar spec → plan → tasks antes do código.
