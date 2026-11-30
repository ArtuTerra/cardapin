# Intent — Fila da equipe

```yaml
author: Arthur e turma SI
date: 2026-11-30
origin: idea
from: docs/PROMPT_1_Concepcao_do_Projeto.md
status: accepted
```

---

## Problem

Garçom e cozinha não veem com clareza há quanto tempo cada pedido ou chamado espera, o que gera demora e cliente sem resposta.

## Proposed outcome

A equipe logada vê a fila de pedidos pendentes com tempo de espera, ajusta quantidades, marca como atendido e atende chamados de mesa.

## Affected users and systems

- Users: usuario (equipe), admin (também pode ver)
- Systems: `pedidos`, `itens_pedido`, `chamados`

## Constraints

- Aula QUA
- Login obrigatório
- Tempo derivado de `created_at` (sem servidor de jobs)

## Out of scope

- Impressora de cozinha, som, métricas, filas por setor

## Open questions

- Polling 5–10s vs Realtime Supabase: polling Query basta no MVP

---

## Decision

- By / date: Arthur, 2026-11-30
