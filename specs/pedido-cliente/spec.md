# Spec — Pedido do cliente

## Source

```yaml
source:
  - type: intent
    path: specs/pedido-cliente/intent.md
  - type: doc
    title: Funcionalidades
    url: docs/02_funcionalidades.md
```

---

## SECTION 1 — Product Vision

**Vision:**
O cliente na mesa consulta o cardápio ativo, monta e envia um pedido e pode chamar o garçom, tudo sem login, para reduzir espera e papel.

---

## SECTION 2 — Users and Use Cases

**Usuário cliente:** vê cardápio da mesa, adiciona itens ao carrinho, envia pedido, chama garçom, vê confirmação.

**Usuário equipe/admin:** não usa estas telas aqui (consomem na fila).

---

## SECTION 3 — Features

**Módulo Cardápio público:**
- O usuário pode ver itens ativos com nome, descrição e preço.
- O sistema esconde itens com `ativo = false`.
- O sistema mostra loading e erro de carga.
- O sistema mostra o estado **vazio** quando não há item ativo, distinto de loading, erro e sucesso.

**Módulo Carrinho / pedido:**
- O usuário pode adicionar/remover itens e alterar quantidades no carrinho local.
- O usuário pode enviar o pedido vinculado à mesa da URL.
- O sistema grava `pedidos` + `itens_pedido` com `preco_unitario` congelado.
- O sistema rejeita envio de carrinho vazio.
- O sistema mostra o estado **vazio** quando o carrinho não tem itens, distinto de loading, erro e sucesso do envio.

**Módulo Chamado:**
- O usuário pode criar um chamado de garçom para a mesa.
- O sistema confirma que o chamado foi registrado.
- O sistema mostra o estado **vazio** enquanto não há confirmação de chamado, distinto de loading, erro e sucesso.

---

## SECTION 4 — User Flows

**Fluxo — Ver cardápio:**
1. Cliente abre `/mesa/5`.
2. O sistema carrega itens ativos.
3. A UI lista nome, descrição e preço.
- **Erro:** se a query falhar, o sistema mostra “não foi possível carregar o cardápio” + tentar de novo.

**Fluxo — Enviar pedido:**
1. Cliente adiciona itens ao carrinho e toca em Enviar.
2. O sistema cria `pedidos` (mesa, pendente) e `itens_pedido`.
3. O sistema navega para confirmação.
- **Erro:** se carrinho vazio, o sistema bloqueia envio; se insert falhar, mantém carrinho e mostra erro.

**Fluxo — Chamar garçom:**
1. Cliente toca em “Chamar garçom”.
2. O sistema INSERT em `chamados` (mesa, pendente).
3. O sistema mostra feedback de sucesso.
- **Erro:** se insert falhar, mensagem de erro e botão permanece disponível.

---

## SECTION 5 — Architecture

- **Frontend:** páginas públicas da mesa; estado de carrinho local (Context ou state)
- **Backend:** Supabase anon key + RLS insert
- **Database:** pedidos, itens_pedido, chamados; leitura itens_cardapio ativos
- **Authentication:** nenhuma para cliente
- **Hosting:** Vercel
- **State remoto:** TanStack Query para cardápio; mutation para pedido/chamado

---

## SECTION 6 — Non-functional Requirements

- **Performance:** cardápio utilizável < 3s em 4G
- **Security:** anon só SELECT ativos + INSERT pedido/chamado; sem UPDATE de fila
- **Scalability:** várias mesas de um restaurante demo
- **Language:** pt-BR
- **Accessibility:** botões grandes para toque
- **Compliance / privacy:** só número/código da mesa

---

## Open questions

- [x] Carrinho só em memória até enviar — ok no MVP
