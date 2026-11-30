# Technical Plan — Fila da equipe

## 1. Final stack

- **Frontend:** React + TanStack Query (`refetchInterval`)
- **Backend / API:** Supabase session JWT
- **Database:** pedidos, itens_pedido, chamados
- **Authentication:** ProtectedRoute (`usuario` | `admin`)
- **Hosting:** Vercel
- **Test runner (unit):** Vitest
- **Test runner (E2E):** nenhum no MVP
- **CI:** nenhum no MVP

### Discarded stacks

- **WebSocket obrigatório:** Realtime é plus; polling cobre a aula
- **Backend Node para timer:** desnecessário — cálculo no client

## 2. Data model

- Reusa entidades de `pedido-cliente`; sem tabelas novas
- Índices úteis: `(status, created_at)` em pedidos e chamados

## 3. Contracts (API or components)

**Supabase:**
- select pedidos pendentes + itens (join ou duas queries)
- update `itens_pedido.quantidade`
- update `pedidos.status = 'atendido'`
- select/update chamados

**Frontend:**
- `<FilaPedidosPage>` — lista + tempo + ações
- `<ChamadosPage>` — lista + atender
- `formatTempoEspera(createdAt)` — util puro (fácil de testar)
- hooks: `useFilaPedidos`, `useAtualizarQuantidade`, `useAtenderPedido`, `useChamados`

## 4. External dependencies

- **date-fns** ou util próprio — formatar “há X min”. Fallback: util local sem lib.
- **@tanstack/react-query** — polling. Fallback: botão atualizar.

## 5. Technical risks and mitigations

- **Risk:** race ao atender o mesmo pedido. **Mitigation:** refetch; update por id; aceitar “já atendido”.
- **Risk:** join N+1. **Mitigation:** select com embed Supabase `itens_pedido(...)`.
- **Risk:** relógio do client errado. **Mitigation:** aceitável no MVP; tempo relativo.

## 6. Build order

1. **Util tempo de espera + testes**
2. **Lista de pedidos pendentes**
3. **Ajuste quantidade + atender pedido**
4. **Lista e atender chamados**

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
