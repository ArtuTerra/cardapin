# Spec — [Nome da feature]

## Source (opcional)

```yaml
source:
  - type: doc
    title: [nome]
    url: [caminho no repo]
  - type: intent
    path: specs/<slug>/intent.md
```

---

## SECTION 1 — Product Vision

**Vision:**
[1 ou 2 frases]

---

## SECTION 2 — Users and Use Cases

**Usuário [papel]:** [ação 1], [ação 2], [ação 3].

---

## SECTION 3 — Features

**Módulo [nome]:**
- O usuário pode [ação].
- O sistema [comportamento automático].

---

## SECTION 4 — User Flows

**Fluxo — [ação]:**
1. O usuário [...].
2. O sistema [...].
- **Erro:** se [...], o sistema [...].

> 3–5 fluxos. Cada um com caminho de erro.

---

## SECTION 5 — Architecture

- **Frontend:** React + Vite + Tailwind
- **Backend:** Supabase (Auth, Postgres, RLS)
- **Database:** PostgreSQL (Supabase)
- **Authentication:** Supabase Auth (só equipe/admin)
- **Hosting:** Vercel
- **State remoto:** TanStack Query
- **Rotas:** React Router (protegidas por perfil)

---

## SECTION 6 — Non-functional Requirements

- **Performance:** [ex.: cardápio útil em < 3s em 4G]
- **Security:** RLS por perfil; cliente sem conta só escreve pedido/chamado
- **Scalability:** 1 restaurante / turma (MVP aula)
- **Language:** pt-BR
- **Accessibility:** formulários com label; contraste legível no celular
- **Compliance / privacy:** sem pagamento; dados mínimos da mesa

---

## Open questions

- [ ] [pergunta] — owner: [...], prazo: [...]
