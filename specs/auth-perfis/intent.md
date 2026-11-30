# Intent — Auth e perfis

```yaml
author: Arthur e turma SI
date: 2026-11-30
origin: idea
from: docs/PROMPT_1_Concepcao_do_Projeto.md
status: accepted
```

---

## Problem

A equipe e o admin precisam de acesso controlado à fila e ao CRUD do cardápio. Sem login e papéis, qualquer pessoa poderia alterar preços ou marcar pedidos.

## Proposed outcome

Equipe e admin entram com email/senha, o sistema sabe se é `admin` ou `usuario`, e rotas sensíveis respeitam o papel. Cliente continua sem conta.

## Affected users and systems

- Users: admin, usuario (equipe)
- Systems: Supabase Auth, tabela `profiles`, rotas protegidas

## Constraints

- Só 2 perfis no MVP
- Stack: Supabase Auth
- Caber na aula de segunda (base)

## Out of scope

- Cadastro self-service público
- OAuth social
- Recuperação de senha elaborada (pode ser link padrão Supabase se der tempo)

## Open questions

- Seed inicial dos usuários: SQL manual na aula — ok

---

## Decision

- By / date: Arthur (validação concepção), 2026-11-30
- Reason (if rejected): —
