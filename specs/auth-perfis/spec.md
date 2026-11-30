# Spec — Auth e perfis

## Source

```yaml
source:
  - type: doc
    title: PROMPT 1 — Concepção
    url: docs/PROMPT_1_Concepcao_do_Projeto.md
  - type: intent
    path: specs/auth-perfis/intent.md
  - type: doc
    title: Visão e permissões
    url: docs/01_visao.md
```

---

## SECTION 1 — Product Vision

**Vision:**
Permitir que admin e equipe façam login e carreguem o papel (`admin` | `usuario`) a partir de `profiles`, para proteger CRUD e fila. Cliente não usa esta feature.

---

## SECTION 2 — Users and Use Cases

**Usuário admin:** entra com email/senha, vê rotas de cardápio e fila, sai da sessão.

**Usuário usuario (equipe):** entra com email/senha, acessa fila/chamados, não acessa CRUD admin, sai da sessão.

**Visitante:** tenta abrir rota protegida e é enviado ao login.

---

## SECTION 3 — Features

**Módulo Login:**
- O usuário pode autenticar com email e senha.
- O sistema exibe erro claro se credenciais forem inválidas.
- O usuário pode encerrar a sessão (logout).

**Módulo Perfis:**
- O sistema carrega `profiles.role` após o login.
- O sistema bloqueia rotas `/admin/*` se `role !== 'admin'`.
- O sistema bloqueia `/equipe/*` se não houver sessão.
- O usuário pode cadastrar conta (nasce como `usuario`).

**Módulo Sessão:**
- O sistema restaura a sessão ao recarregar a página (Supabase session).
- O sistema expõe loading enquanto resolve a sessão inicial.

---

## SECTION 4 — User Flows

**Fluxo — Login com sucesso:**
1. O usuário abre `/login` e informa email/senha.
2. O sistema autentica no Supabase Auth.
3. O sistema busca `profiles` e redireciona admin → `/admin/itens`, usuario → `/equipe`.
- **Erro:** se email/senha inválidos, o sistema mostra mensagem e permanece em `/login`.

**Fluxo — Acesso sem sessão:**
1. O visitante abre `/equipe`.
2. O sistema detecta ausência de sessão.
3. O sistema redireciona para `/login` (opcional: `?next=`).
- **Erro:** se após login o perfil estiver ausente em `profiles`, o sistema mostra erro de configuração e faz logout.

**Fluxo — Logout:**
1. O usuário autenticado clica em Sair.
2. O sistema encerra a sessão Supabase.
3. O sistema navega para `/login`.
- **Erro:** se o logout falhar na rede, o sistema ainda limpa estado local e informa para tentar de novo.

---

## SECTION 5 — Architecture

- **Frontend:** React + Vite + JS + Tailwind v4; `AuthContext`; `RotaPrivada` / `RotaAdmin`; `services/`
- **Backend:** Supabase Auth
- **Database:** `profiles` com `role` (PK = `auth.users.id`)
- **Authentication:** email/senha + cadastro (confirm e-mail OFF em sala)
- **Hosting:** Vercel
- **State:** Context para sessão/perfil

---

## SECTION 6 — Non-functional Requirements

- **Performance:** resolução de sessão inicial < 2s em condições normais
- **Security:** sem `service_role` no browser; RLS em `profiles`
- **Scalability:** poucos usuários seed da turma
- **Language:** pt-BR
- **Accessibility:** inputs com label; foco no erro
- **Compliance / privacy:** só email de equipe/admin

---

## Open questions

- [x] Como criar usuários iniciais? — owner: turma, SQL seed em `database/`
