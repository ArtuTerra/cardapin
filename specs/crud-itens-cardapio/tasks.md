# Tasks — CRUD itens do cardápio

**Status:** Not Started

> Depende de `auth-perfis` (`RotaAdmin` + sessão).

**Verificação da aula:** manual — `cd frontend && npm run build` e o fluxo no navegador. Vitest não é obrigatório. Leitura e gravação de `itens_cardapio` só em `services/`.

---

## Phase 0 — Schema

- [ ] TASK-01 — ⚙️ **SQL `itens_cardapio` + RLS admin**

  Criterion: docs/03 e docs/04

  Files: `database/002_itens_cardapio.sql`

  Verify: revisão SQL + apply no projeto Supabase

  Done when: policies SELECT público (ativos) / ALL admin

  Evidence:

---

## Phase 1 — Lista e formulário

### Feature: listar itens

- [ ] TASK-10 — 🔴 **Conferir no navegador: a lista retorna os itens**

  Criterion: `spec.md §3 → listar todos os itens`

  Files: `frontend/src/services/itens.js`

  Verify: fluxo no navegador na lista admin. `cd frontend && npm run build`. Vitest não é obrigatório.

  Done when: os itens exibidos vêm de `services/itens.js` e o build termina com exit 0

  Evidence:

- [ ] TASK-11 — 🟢 **Implementar listagem admin**

  Criterion: lista com loading, erro, vazio e sucesso

  Files: `frontend/src/pages/admin/ItensListPage.jsx`, `frontend/src/services/itens.js`

  Verify: fluxo no navegador (loading, erro, lista vazia e lista com itens) e `cd frontend && npm run build`

  Done when: build exit 0 e a página distingue os quatro estados

  Evidence:

### Feature: criar/editar com validação

- [ ] TASK-20 — 🔴 **Conferir no navegador: validação nome/preço**

  Criterion: `spec.md §3 → valida nome e preço ≥ 0`

  Files: `frontend/src/lib/itemValidation.js`

  Verify: fluxo no navegador no formulário (nome vazio e preço inválido). `cd frontend && npm run build`. Vitest não é obrigatório.

  Done when: o formulário recusa nome vazio e preço negativo; build exit 0

  Evidence:

- [ ] TASK-21 — 🟢 **Implementar form create/edit + mutations**

  Criterion: criar/editar item; criação abre em estado vazio; gravar passa por `services/`

  Files: `frontend/src/pages/admin/ItemFormPage.jsx`, `frontend/src/services/itens.js`

  Verify: fluxo no navegador (criar e editar) e `cd frontend && npm run build`

  Done when: build exit 0; criar e editar gravam pelo `services/itens.js`

  Evidence:

### Feature: desativar

- [ ] TASK-30 — 🟢 **Toggle `ativo` na lista**

  Criterion: marcar inativo; lista sem itens permanece estado vazio

  Files: `frontend/src/pages/admin/ItensListPage.jsx`, `frontend/src/services/itens.js`

  Verify: fluxo no navegador (inativar um item) e `cd frontend && npm run build`

  Done when: item inativo continua na lista admin e o build termina com exit 0

  Evidence:

---

## Coverage matrix

| spec §3 feature | plan contract/entity | task IDs |
|---|---|---|
| Listar itens | `services/itens.js` / ItensListPage | TASK-10 + TASK-11 |
| Loading/erro/vazio/sucesso da lista | Query states na ItensListPage | TASK-11 |
| Criar item | insert em `services/itens.js` + ItemFormPage | TASK-20 + TASK-21 |
| Editar item | update em `services/itens.js` + ItemFormPage | TASK-21 |
| Estado vazio do formulário de criação | ItemFormPage | TASK-21 |
| Validar nome/preço | itemValidation.js | TASK-20 + TASK-21 |
| Inativar item | update ativo em `services/itens.js` | TASK-30 |
| Estado vazio ao inativar/excluir | ItensListPage | TASK-30 |
| Excluir/inativar política | SQL RESTRICT + soft | TASK-01 + TASK-30 |
