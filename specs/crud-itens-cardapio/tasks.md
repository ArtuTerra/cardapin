# Tasks — CRUD itens do cardápio

**Status:** Not Started

> Depende de `auth-perfis` (AdminRoute + sessão).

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

- [ ] TASK-10 — 🔴 **Test: hook/lista retorna itens**

  Criterion: `spec.md §3 → listar todos os itens`

  Files: `frontend/src/hooks/useItens.test.ts`

  Verify: `npx vitest run src/hooks/useItens`

  Done when: Red esperado

  Evidence:

- [ ] TASK-11 — 🟢 **Implementar listagem admin**

  Criterion: lista + loading + erro

  Files: `frontend/src/pages/admin/ItensListPage.tsx`, hooks

  Verify: `npx vitest run src/hooks/useItens`

  Done when: exit 0

  Evidence:

### Feature: criar/editar com validação

- [ ] TASK-20 — 🔴 **Test: validação nome/preço**

  Criterion: `spec.md §3 → valida nome e preço ≥ 0`

  Files: `frontend/src/lib/itemValidation.test.ts`

  Verify: `npx vitest run src/lib/itemValidation`

  Done when: Red

  Evidence:

- [ ] TASK-21 — 🟢 **Implementar form create/edit + mutations**

  Criterion: criar/editar item

  Files: `frontend/src/pages/admin/ItemFormPage.tsx`

  Verify: testes de validação + mutation mock

  Done when: exit 0

  Evidence:

### Feature: desativar

- [ ] TASK-30 — 🟢 **Toggle `ativo` na lista**

  Criterion: marcar inativo

  Files: `ItensListPage.tsx` + mutation

  Verify: teste de mutation ou manual checklist na aula

  Done when: item inativo não quebra lista

  Evidence:

---

## Coverage matrix

| spec §3 feature | plan contract/entity | task IDs |
|---|---|---|
| Listar itens | select itens_cardapio / ItensListPage | TASK-10 + TASK-11 |
| Loading/erro lista | Query states | TASK-11 |
| Criar item | insert + ItemFormPage | TASK-20 + TASK-21 |
| Editar item | update + ItemFormPage | TASK-21 |
| Validar nome/preço | itemValidation | TASK-20 + TASK-21 |
| Inativar item | update ativo | TASK-30 |
| Excluir/inativar política | SQL RESTRICT + soft | TASK-01 + TASK-30 |
