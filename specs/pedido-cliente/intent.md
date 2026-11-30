# Intent — Pedido do cliente

```yaml
author: Arthur e turma SI
date: 2026-11-30
origin: idea
from: docs/PROMPT_1_Concepcao_do_Projeto.md
status: accepted
```

---

## Problem

O cliente na mesa espera o garçom para ver o cardápio e anotar o pedido no papel, o que atrasa e gera esquecimento.

## Proposed outcome

Na mesa, pelo celular, o cliente vê itens/preços, monta o pedido, envia, e pode chamar o garçom — sem criar conta.

## Affected users and systems

- Users: cliente (anônimo)
- Systems: `itens_cardapio` (leitura), `pedidos`, `itens_pedido`, `chamados`

## Constraints

- Sem login do cliente
- Mesa identificada na URL (`/mesa/:mesa`)
- Aula SEG

## Out of scope

- Pagamento, tip, split de conta, fidelidade

## Open questions

- Realtime para confirmação: opcional; confirmação local basta no MVP

---

## Decision

- By / date: Arthur, 2026-11-30
