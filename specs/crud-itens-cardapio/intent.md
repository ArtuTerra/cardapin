# Intent — CRUD itens do cardápio

```yaml
author: Arthur e turma SI
date: 2026-11-30
origin: idea
from: docs/PROMPT_1_Concepcao_do_Projeto.md
status: accepted
```

---

## Problem

Sem um jeito fácil de cadastrar, editar e remover pratos/preços, o cardápio digital fica desatualizado e a equipe volta ao papel.

## Proposed outcome

O admin mantém a lista de itens (nome, descrição, preço, ativo) pela web, e o cardápio público reflete só o que está ativo.

## Affected users and systems

- Users: admin
- Systems: `itens_cardapio`, telas `/admin/itens*`

## Constraints

- CRUD completo nesta entidade
- Só `admin` muta (RLS)
- Aula SEG

## Out of scope

- Categorias, imagens, estoque, combos

## Open questions

- Delete físico vs `ativo=false`: preferir soft (`ativo`) + delete opcional

---

## Decision

- By / date: Arthur, 2026-11-30
