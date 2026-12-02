# Project conception document
_Exported on 12/2/2026 at 19:13:46 GMT-3 from Grok Build (3.32.24)_

---

**User**

@docs/PROMPT_1_Concepcao_do_Projeto.md 

---

**Grok Build**

I'll read the prompt file to see what you want executed.

O contexto está claro o bastante para fechar o MVP em duas aulas — não preciso de perguntas agora. Segue a concepção **até o item 3** (modelo de dados), para você validar antes de permissões, telas e estrutura.

---

## 1. Visão

**Problema (uma frase):** no restaurante, o cliente depende do garçom para ver o cardápio e pedir, e a equipe não enxerga com clareza há quanto tempo cada mesa espera.

**Público:** cliente na mesa (sem login), equipe (garçom/cozinha, perfil `usuario`) e administrador do cardápio (perfil `admin`).

**Fora do escopo:** entregas, PWA, pagamento online, avaliações e relatórios de vendas.

---

## 2. Funcionalidades (histórias)

| # | História | Aula |
|---|----------|------|
| 1 | Como **cliente**, quero ver o cardápio da mesa com nome, descrição e preço, para decidir o que pedir sem esperar o garçom. | [SEG] |
| 2 | Como **cliente**, quero montar um pedido (itens + quantidades) e enviá-lo, para a cozinha/garçom receberem na hora. | [SEG] |
| 3 | Como **cliente**, quero chamar o garçom pela tela, para pedir ajuda sem precisar gritar ou levantar. | [SEG] |
| 4 | Como **admin**, quero fazer login e cadastrar/editar/remover itens do cardápio e seus preços, para manter o menu atualizado. | [SEG] |
| 5 | Como **usuario** (equipe), quero fazer login e ver a fila de pedidos com o tempo de espera, para priorizar quem espera mais. | [QUA] |
| 6 | Como **usuario**, quero ajustar a quantidade de um item do pedido e marcar o pedido como atendido, para corrigir o pedido e liberar a fila. | [QUA] |
| 7 | Como **usuario**, quero ver e atender os chamados do garçom, para ir à mesa quando o cliente pedir. | [QUA] |

**Por quê essa divisão:** na segunda-feira montamos o fluxo público + CRUD do cardápio (base do produto); na quarta fechamos a operação da equipe (fila, tempo, status e chamados), que depende do pedido já existir.

**Perfis (só 2, como pediu o escopo das aulas):**
- `admin` — gerencia o cardápio  
- `usuario` — equipe (garçom/cozinha)  
- Cliente **não** tem perfil: acessa rotas públicas pela mesa  

---

## 3. Modelo de dados

### Entidades (5)

#### 1. `profiles` (ligada ao login do Supabase Auth)
| Atributo | Tipo | Observação |
|----------|------|------------|
| `id` | `uuid` | PK = `auth.users.id` |
| `nome` | `text` | nome exibido |
| `perfil` | `text` | `'admin'` ou `'usuario'` |
| `created_at` | `timestamptz` | padrão `now()` |

#### 2. `itens_cardapio` — **CRUD completo** (admin)
| Atributo | Tipo | Observação |
|----------|------|------------|
| `id` | `uuid` | PK |
| `nome` | `text` | obrigatório |
| `descricao` | `text` | opcional |
| `preco` | `numeric(10,2)` | obrigatório |
| `ativo` | `boolean` | default `true` (esconde do cardápio sem apagar) |
| `created_at` | `timestamptz` | |

#### 3. `pedidos`
| Atributo | Tipo | Observação |
|----------|------|------------|
| `id` | `uuid` | PK |
| `mesa` | `text` | identificação da mesa (ex.: `"5"`) |
| `status` | `text` | `'pendente'` \| `'atendido'` |
| `created_at` | `timestamptz` | base do tempo de espera |
| `updated_at` | `timestamptz` | |

#### 4. `itens_pedido` — relacionamento **1:N** com `pedidos`
| Atributo | Tipo | Observação |
|----------|------|------------|
| `id` | `uuid` | PK |
| `pedido_id` | `uuid` | FK → `pedidos.id` |
| `item_cardapio_id` | `uuid` | FK → `itens_cardapio.id` |
| `quantidade` | `integer` | equipe pode ajustar |
| `preco_unitario` | `numeric(10,2)` | preço no momento do pedido (histórico) |

#### 5. `chamados`
| Atributo | Tipo | Observação |
|----------|------|------------|
| `id` | `uuid` | PK |
| `mesa` | `text` | mesa que chamou |
| `status` | `text` | `'pendente'` \| `'atendido'` |
| `created_at` | `timestamptz` | tempo de espera do chamado |

### Relacionamentos
- `auth.users` **1:1** `profiles`
- `pedidos` **1:N** `itens_pedido`
- `itens_cardapio` **1:N** `itens_pedido`
- `chamados` independentes (só identificam a mesa; sem FK obrigatória neste MVP)

### Diagrama ER

```mermaid
erDiagram
  profiles {
    uuid id PK
    text nome
    text perfil
    timestamptz created_at
  }

  itens_cardapio {
    uuid id PK
    text nome
    text descricao
    numeric preco
    boolean ativo
    timestamptz created_at
  }

  pedidos {
    uuid id PK
    text mesa
    text status
    timestamptz created_at
    timestamptz updated_at
  }

  itens_pedido {
    uuid id PK
    uuid pedido_id FK
    uuid item_cardapio_id FK
    integer quantidade
    numeric preco_unitario
  }

  chamados {
    uuid id PK
    text mesa
    text status
    timestamptz created_at
  }

  pedidos ||--o{ itens_pedido : "tem"
  itens_cardapio ||--o{ itens_pedido : "aparece_em"
```

**Por quê esse modelo:**  
- `profiles` separa “quem logou” de “qual papel tem”.  
- `itens_cardapio` é o único CRUD completo do admin — cabe bem em uma aula.  
- `pedidos` + `itens_pedido` modelam o carrinho enviado (1 pedido, vários itens) e permitem ajustar quantidade sem recriar o pedido.  
- `preco_unitario` no item do pedido evita que mudança de preço no cardápio altere pedidos antigos.  
- `chamados` ficam simples e separados para o “chamar garçom” não misturar com comida.

---

## Resumo (5 linhas — o aluno explica assim)

1. O cliente na mesa abre o cardápio no celular, pede e pode chamar o garçom, sem criar conta.  
2. A equipe (perfil `usuario`) vê a fila de pedidos e chamados e prioriza pelo tempo de espera.  
3. O admin mantém o cardápio: cadastra, edita e remove itens e preços.  
4. No banco temos perfis, itens do cardápio, pedidos, itens de cada pedido e chamados.  
5. Em duas aulas: segunda = cardápio público + CRUD do admin; quarta = fila da equipe e atendimento.

---

Valide o item 3 (entidades, atributos e relacionamentos). Quando estiver ok, sigo com **4. Permissões (RLS)**, **5. Telas/rotas** e **6. Estrutura de pastas + arquivos**.

---

**User**

Agora utilize o padrão SDD, crire a SKILL para construcao de specs e já execute para criar todas as specs e documentações de contexto deste projeto.

---

**Grok Build**

Vou localizar o padrão SDD disponível, ler a skill de criação de skills e montar a skill de specs para este projeto.

Baixando os templates SDD e montando a skill do projeto, depois gero docs e specs.

Contexto HIGH (PROMPT 1 + concepção validada). Criando a skill SDD no projeto e, em seguida, gerando docs e specs.

Skill pronta. Gerando a documentação de contexto e as specs do MVP.

Contexto HIGH (PROMPT 1 + concepção). Criei a skill SDD e já executei o ciclo completo de documentação — sem código de produto ainda.

### Skill SDD
`.cursor/skills/sdd-criar-specs/` — ciclo Intent → Spec → Plan → Tasks, templates em pt-BR, escopo das 2 aulas e stack do curso.

### Docs de contexto
`docs/CONTEXTO.md` + `01`–`06` (visão, funcionalidades, modelo, **permissões/RLS**, telas/rotas, arquitetura).

### Specs (cada uma com `intent` / `spec` / `plan` / `tasks`)
| Spec | Aula |
|------|------|
| `auth-perfis` | SEG |
| `crud-itens-cardapio` | SEG |
| `pedido-cliente` | SEG |
| `fila-equipe` | QUA |

Índice e decisões compartilhadas: `specs/INDEX.md`.

### Estrutura
`README.md`, `frontend/`, `database/`, `.gitignore` (inclui `specs/**/.work/`).

Próximo passo natural: executar `TASK-01` de `specs/auth-perfis/tasks.md` (scaffold do Vite) — passo a passo ou em loop. Qual prefere?

---

**User**

@docs/PROMPT_2_Especificacao_Tecnica_React_Supabase.md 

---

**Grok Build**

Vou ler o PROMPT 2 e alinhar com as specs/docs que já existem.

PROMPT 2 corrige a stack (JS, não TS; `role`; chave publishable) e pede uma etapa por vez. Vou alinhar docs/specs, instalar o Impeccable e entregar só o `schema.sql` comentado — depois espero seu OK.

Alinhando as specs de auth e as rotas ao PROMPT 2 (`role`, JS, `services/`).

Li o PROMPT 2 e alinhei o projeto a ele. **Etapa desta mensagem: só o banco** — sem scaffold do front ainda.

### O que foi feito agora
- Docs/specs corrigidos: **JS** (não TS), `profiles.role`, `is_admin()`, `services/`, `VITE_SUPABASE_PUBLISHABLE_KEY`, `RotaPrivada`/`RotaAdmin`
- Impeccable instalado em `.agents/skills/impeccable/`; direção em `docs/design.md`
- **`database/schema.sql`** gerado (comentado)

### Explicação do `schema.sql` (antes de você rodar)

| Bloco | O que faz | Por quê |
|-------|-----------|---------|
| `is_admin()` | Lê se o usuário logado tem `role = 'admin'` | `SECURITY DEFINER` evita loop de RLS nas policies |
| `profiles` | `id` → `auth.users`, `nome`, `role` | Papel fora do Auth; cadastro nasce `usuario` |
| Trigger `handle_new_user` | Cria profile no signup | Todo aluno cadastrado já tem linha |
| Trigger `impedir_mudanca_role` | Bloqueia mudança de `role` se `auth.uid()` existe | Ninguém se promove pelo app; no SQL Editor `auth.uid()` é nulo e a promoção manual funciona |
| `itens_cardapio` + RLS | Anon vê só `ativo`; só admin muta | Cardápio público vs CRUD |
| `pedidos` / `itens_pedido` | Anon pode INSERT; autenticado SELECT/UPDATE | Mesa pede; equipe atende |
| `chamados` | Mesma ideia | Chamar garçom |
| Seed de 3 itens | Só se a tabela estiver vazia | Testar a mesa antes do CRUD |

**Depois de colar no SQL Editor:** desative **Confirm email** no Auth (limite de e-mail trava a turma).

**Promover o 1º admin** (depois do primeiro cadastro):

```sql
UPDATE public.profiles
SET role = 'admin'
WHERE id = (
  SELECT id FROM auth.users WHERE email = 'seu-email@exemplo.com'
);
```

### Conceito da disciplina
**Autorização no dado (RLS)** ≠ esconder botão no React. A matriz de `docs/04_permissoes.md` vira policy no Postgres.

### Como testar
1. Supabase → SQL Editor → rodar `database/schema.sql`
2. Conferir Tables + Policies
3. Auth → Confirm email OFF
4. (Opcional) inserir um user de teste e promover a admin

### Commit sugerido
`docs(database): adiciona schema.sql com profiles, RLS e is_admin`

---

Quando disser **OK**, sigo a próxima micro-etapa da SEG: scaffold do Vite (JS + Tailwind v4) + `.env.example` + pastas `services/contexts/routes`.

---

**User**

Vamos parar e continuar depois

---

**Grok Build**

Combinado, Arthur. Pausamos aqui.

**Onde paramos:** `database/schema.sql` pronto e explicado — ainda **não** rodamos no Supabase e o frontend ainda **não** foi scaffoldado.

**Próximo passo quando voltar:** OK → Vite (JS + Tailwind v4) + `.env.example` + pastas `services/contexts/routes`.

---

**User**

preciso que gere um handoff para que eu continue em outro contexto quando abrir novamente a execução.

---

**Grok Build**

Vou gerar um handoff objetivo em `docs/` com estado atual, decisões e o próximo passo exato.

Handoff em [`docs/HANDOFF.md`](docs/HANDOFF.md) (também linkado em `docs/CONTEXTO.md`).

Inclui: estado do que está pronto, stack PROMPT 2, cursor exato da pausa, próximo passo, drift das specs e checklist.

**Para retomar em outro contexto**, cole:

```text
Continue o Cardápio Digital a partir de docs/HANDOFF.md.
Leia também docs/PROMPT_2_Especificacao_Tecnica_React_Supabase.md e specs/INDEX.md.
Respeite: uma etapa por vez, JS sem TS, Tailwind v4, services/, role em profiles, esperar meu OK.
Próximo: confirmar schema no Supabase (se ainda não rodei) e scaffold do frontend Vite.
```

