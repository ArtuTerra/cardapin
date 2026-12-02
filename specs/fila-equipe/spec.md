# Spec — Fila da equipe

## Source

```yaml
source:
  - type: intent
    path: specs/fila-equipe/intent.md
  - type: doc
    title: Telas e rotas
    url: docs/05_telas_rotas.md
```

---

## SECTION 1 — Product Vision

**Vision:**
A equipe acompanha pedidos e chamados pendentes com tempo de espera, ajusta quantidades e marca atendimento, para priorizar quem espera mais e dar retorno ao cliente.

---

## SECTION 2 — Users and Use Cases

**Usuário usuario:** vê fila, vê tempo, ajusta qtd, marca pedido/chamado atendido.

**Usuário admin:** mesmas ações da fila (além do CRUD em outra spec).

**Cliente:** não acessa estas telas.

---

## SECTION 3 — Features

**Módulo Fila de pedidos:**
- O usuário autenticado pode listar pedidos `pendente` com mesa, itens e tempo de espera.
- O sistema atualiza a lista periodicamente (polling) ou sob demanda (refresh).
- O usuário pode ajustar a `quantidade` de um `itens_pedido`.
- O usuário pode marcar um pedido como `atendido`.
- O sistema mostra loading e erro.
- O sistema mostra o estado **vazio** quando a consulta conclui sem pedido pendente, distinto de loading, erro e sucesso.

**Módulo Chamados:**
- O usuário autenticado pode listar chamados `pendente` com mesa e tempo.
- O usuário pode marcar chamado como `atendido`.
- O sistema mostra o estado **vazio** quando a consulta conclui sem chamado pendente, distinto de loading, erro e sucesso.

**Módulo Tempo:**
- O sistema calcula espera a partir de `created_at` (ex.: “há 4 min”).
- O sistema destaca visualmente esperas longas (opcional UX, ex.: > 10 min).
- O sistema mostra o estado **vazio** quando não há pedido ou chamado pendente para calcular a espera, distinto de loading, erro e sucesso.

---

## SECTION 4 — User Flows

**Fluxo — Priorizar pela espera:**
1. Equipe abre `/equipe`.
2. O sistema lista pendentes ordenados por `created_at` asc (mais antigos primeiro).
3. A UI mostra tempo relativo por pedido.
- **Erro:** se a query falhar, mensagem + retry; não mostra lista vazia silenciosa sem distinguir erro.

**Fluxo — Ajustar quantidade e atender:**
1. Equipe altera a quantidade de um item e salva.
2. O sistema UPDATE `itens_pedido.quantidade`.
3. Equipe marca pedido como atendido; some da fila pendente.
- **Erro:** se UPDATE falhar (rede/RLS), o sistema reverte UI otimista e avisa.

**Fluxo — Atender chamado:**
1. Equipe abre `/equipe/chamados`.
2. Seleciona um chamado pendente e marca atendido.
3. O chamado sai da lista pendente.
- **Erro:** se já estiver atendido por outro dispositivo, a lista refetch e o item desaparece sem crash.

---

## SECTION 5 — Architecture

- **Frontend:** pages equipe + Query com `refetchInterval`
- **Backend:** Supabase authenticated
- **Database:** updates em pedidos/itens_pedido/chamados
- **Authentication:** ProtectedRoute
- **Hosting:** Vercel

---

## SECTION 6 — Non-functional Requirements

- **Performance:** refetch leve a cada ~5–10s
- **Security:** só autenticados leem/atualizam fila (RLS)
- **Scalability:** dezenas de pedidos por serviço demo
- **Language:** pt-BR
- **Accessibility:** tempo legível (não só cor)
- **Compliance / privacy:** só código da mesa

---

## Open questions

- [x] Polling via TanStack Query — padrão MVP
