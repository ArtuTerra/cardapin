# Spec — CRUD itens do cardápio

## Source

```yaml
source:
  - type: intent
    path: specs/crud-itens-cardapio/intent.md
  - type: doc
    title: Modelo de dados
    url: docs/03_modelo_dados.md
```

---

## SECTION 1 — Product Vision

**Vision:**
O administrador cadastra, edita, desativa/remove itens do cardápio e define preços, para o menu público permanecer correto.

---

## SECTION 2 — Users and Use Cases

**Usuário admin:** lista itens, cria, edita preço/descrição, desativa ou remove, vê feedback de sucesso/erro.

**Usuário usuario:** não acessa estas telas (redirect).

**Cliente:** não usa CRUD; só consome itens ativos (outra spec).

---

## SECTION 3 — Features

**Módulo Lista:**
- O usuário admin pode listar todos os itens (ativos e inativos).
- O sistema mostra loading e estado de erro da listagem.
- O sistema mostra o estado **vazio** quando a listagem conclui sem itens, distinto de loading, erro e sucesso.

**Módulo Formulário:**
- O usuário admin pode criar item com nome, descrição e preço.
- O usuário admin pode editar um item existente.
- O sistema valida nome obrigatório e preço ≥ 0.
- O sistema mostra o estado **vazio** no formulário de criação, distinto de loading, erro e sucesso ao salvar.

**Módulo Remoção / ativação:**
- O usuário admin pode marcar item como inativo (esconder do público).
- O usuário admin pode excluir item (se a política permitir) ou apenas inativar.
- O sistema mostra o estado **vazio** quando não há item na lista para inativar ou excluir, distinto de loading, erro e sucesso da ação.

---

## SECTION 4 — User Flows

**Fluxo — Criar item:**
1. Admin abre `/admin/itens/novo` e preenche o form.
2. O sistema valida e faz INSERT em `itens_cardapio`.
3. O sistema volta à lista com o item visível.
- **Erro:** se RLS negar ou rede falhar, o sistema mantém os dados no form e mostra erro.

**Fluxo — Editar preço:**
1. Admin abre `/admin/itens/:id`, altera o preço e salva.
2. O sistema faz UPDATE.
3. A lista reflete o novo preço.
- **Erro:** se id inexistente, o sistema mostra “item não encontrado”.

**Fluxo — Desativar item:**
1. Admin desativa um item na lista ou no form.
2. O sistema seta `ativo = false`.
3. O cardápio público deixa de exibir o item (spec pedido-cliente).
- **Erro:** se UPDATE falhar, o toggle volta ao estado anterior.

---

## SECTION 5 — Architecture

- **Frontend:** páginas admin + mutations TanStack Query
- **Backend:** Supabase `from('itens_cardapio')`
- **Database:** tabela `itens_cardapio` + RLS admin
- **Authentication:** AdminRoute
- **Hosting:** Vercel

---

## SECTION 6 — Non-functional Requirements

- **Performance:** lista < 1s com dezenas de itens
- **Security:** só admin muta (RLS)
- **Scalability:** 1 cardápio da turma
- **Language:** pt-BR
- **Accessibility:** labels nos campos; botões com texto claro
- **Compliance / privacy:** sem dados pessoais nos itens

---

## Open questions

- [x] Soft delete via `ativo` como padrão — confirmado
