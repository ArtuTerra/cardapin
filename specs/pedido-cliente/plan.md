# Technical Plan — Pedido do cliente

## 1. Final stack

- **Frontend:** React + Vite + Tailwind + TanStack Query + Cart Context
- **Backend / API:** Supabase anon
- **Database:** `pedidos`, `itens_pedido`, `chamados` (+ leitura `itens_cardapio`)
- **Authentication:** none (cliente)
- **Hosting:** Vercel
- **Test runner (unit):** Vitest
- **Test runner (E2E):** nenhum no MVP
- **CI:** nenhum no MVP

### Discarded stacks

- **Conta obrigatória do cliente:** contradiz o problema da mesa
- **Carrinho no banco antes de enviar:** complexidade sem ganho no MVP

## 2. Data model

- **pedidos** — `mesa`, `status`, timestamps
- **itens_pedido** — N de pedidos; `quantidade`, `preco_unitario`, FK item
- **chamados** — `mesa`, `status`, `created_at`

## 3. Contracts (API or components)

**Supabase:**
- `from('itens_cardapio').select().eq('ativo', true)`
- insert pedido + itens (duas etapas ou RPC simples se necessário)
- `from('chamados').insert({ mesa, status: 'pendente' })`

**Frontend:**
- `<MesaPage>` — cardápio + carrinho (`/mesa/:mesa`); carrinho em `useState`
- `<ItemCardapio>` e `<Carrinho>` — props
- `<MesaConfirmadaPage>` — pedido enviado (`/mesa/:mesa/confirmado`)
- `services/cardapio.js`, `services/pedidosCliente.js`, `services/chamados.js`

## 4. External dependencies

- **@tanstack/react-query** — cardápio. Fallback: botão retry.
- **@supabase/supabase-js** — inserts. Fallback: erro amigável.

## 5. Technical risks and mitigations

- **Risk:** insert pedido ok e itens falham. **Mitigation:** ordenar operações; se falhar itens, marcar/compensar ou usar RPC transaction.
- **Risk:** abuso de inserts anônimos. **Mitigation:** aceitável no MVP aula; rate limit fica fora.
- **Risk:** mesa inválida na URL. **Mitigation:** validar string não vazia; default demo `1`.

## 6. Build order

1. **SQL pedidos/itens_pedido/chamados + RLS anon insert**
2. **Cardápio público**
3. **Carrinho local**
4. **Enviar pedido**
5. **Chamar garçom + confirmação**

## 7. Execution strategy

- [x] **Passo a passo**
- [ ] **Loop autônomo**

## 8. Definition of done for the plan

- [x] Features mapeadas
- [x] Riscos mitigados
- [x] Build order ok
- [x] Vitest
- [x] Passo a passo
- [x] Stack curso
- [x] Batch SDD autorizado
