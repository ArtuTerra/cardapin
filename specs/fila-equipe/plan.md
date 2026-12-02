# Technical Plan — Fila da equipe

## 1. Final stack

- **Frontend:** React + TanStack Query (`refetchInterval`)
- **Backend / API:** Supabase session JWT
- **Database:** pedidos, itens_pedido, chamados
- **Authentication:** RotaPrivada (`usuario` | `admin`)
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
- `<EquipePage>` — fila de pedidos (`/equipe`)
- `<ChamadosPage>` — chamados (`/equipe/chamados`)
- `<CartaoPedido>` e `<CartaoChamado>` — props
- `textoEspera(createdAt)` na página — “há X min”, sem biblioteca de data
- `services/fila.js` — leitura e update da fila e dos chamados

## 4. External dependencies

- Função local `textoEspera`. Sem date-fns.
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
