# Technical Plan — CRUD itens do cardápio

## 1. Final stack

- **Frontend:** React + Vite + Tailwind + TanStack Query
- **Backend / API:** Supabase JS
- **Database:** `itens_cardapio`
- **Authentication:** RotaAdmin + RLS `is_admin()`
- **Hosting:** Vercel
- **Test runner (unit):** Vitest
- **Test runner (E2E):** nenhum no MVP
- **CI:** nenhum no MVP

### Discarded stacks

- **CMS headless:** overkill para 2 aulas

## 2. Data model

- **itens_cardapio** — `id`, `nome`, `descricao`, `preco`, `ativo`, `created_at`. Sem FK de dono (1 restaurante).

## 3. Contracts (API or components)

**Supabase:**
- `select * from itens_cardapio order by nome`
- `insert` / `update` / `delete` (ou update `ativo`)

**Frontend:**
- `<AdminItensPage>` — lista + ações (`/admin/itens`)
- `<AdminItemFormPage>` — o mesmo form cria e edita (`/admin/itens/novo` e `/admin/itens/:id`)
- `<FormItem>` — campos controlados
- `useQuery` / `useMutation` em `services/itens.js`

## 4. External dependencies

- **@tanstack/react-query** — cache da lista. Fallback: refetch manual.
- Formulário controlado no React. Sem biblioteca de formulário.

## 5. Technical risks and mitigations

- **Risk:** admin apaga item referenciado em `itens_pedido`. **Mitigation:** preferir `ativo=false`; FK ON DELETE RESTRICT.
- **Risk:** preço com vírgula/pt-BR. **Mitigation:** parse normalizado para `numeric`.
- **Risk:** UI admin acessível sem RLS. **Mitigation:** políticas SQL + RotaAdmin.

## 6. Build order

1. **SQL tabela + RLS** 
2. **Listagem**
3. **Create/Edit form**
4. **Ativar/desativar**

## 7. Execution strategy

- [x] **Passo a passo**
- [ ] **Loop autônomo**

## 8. Definition of done for the plan

- [x] Features mapeadas
- [x] Riscos com mitigação
- [x] Build order ok
- [x] Vitest
- [x] Passo a passo
- [x] Stack do curso
- [x] Batch SDD autorizado
