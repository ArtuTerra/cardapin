# 3. Modelo de dados

5 entidades. CRUD completo em `itens_cardapio`. Relação 1:N: `pedidos` → `itens_pedido`.

Alinhado ao [PROMPT 2](PROMPT_2_Especificacao_Tecnica_React_Supabase.md): coluna `role` (não `perfil`).

## Entidades

### `profiles` (1:1 com `auth.users`)

| Atributo | Tipo PG | Observação |
|----------|---------|------------|
| `id` | `uuid` | PK = `auth.users.id` |
| `nome` | `text` | nome exibido |
| `role` | `text` | `'admin'` \| `'usuario'` — todo cadastro nasce `usuario` |
| `created_at` | `timestamptz` | default `now()` |

Trigger no cadastro cria a linha. O primeiro admin é promovido **manualmente** no SQL Editor. O cliente **não** pode alterar o próprio `role`.

### `itens_cardapio` — CRUD admin

| Atributo | Tipo PG | Observação |
|----------|---------|------------|
| `id` | `uuid` | PK |
| `nome` | `text` | obrigatório |
| `descricao` | `text` | opcional |
| `preco` | `numeric(10,2)` | obrigatório |
| `ativo` | `boolean` | default `true` |
| `created_at` | `timestamptz` | |

### `pedidos`

| Atributo | Tipo PG | Observação |
|----------|---------|------------|
| `id` | `uuid` | PK |
| `mesa` | `text` | ex.: `"5"` |
| `status` | `text` | `'pendente'` \| `'atendido'` |
| `created_at` | `timestamptz` | base do tempo de espera |
| `updated_at` | `timestamptz` | |

### `itens_pedido` — N de `pedidos`

| Atributo | Tipo PG | Observação |
|----------|---------|------------|
| `id` | `uuid` | PK |
| `pedido_id` | `uuid` | FK → `pedidos.id` |
| `item_cardapio_id` | `uuid` | FK → `itens_cardapio.id` |
| `quantidade` | `integer` | equipe pode ajustar |
| `preco_unitario` | `numeric(10,2)` | preço no momento do pedido |

### `chamados`

| Atributo | Tipo PG | Observação |
|----------|---------|------------|
| `id` | `uuid` | PK |
| `mesa` | `text` | mesa que chamou |
| `status` | `text` | `'pendente'` \| `'atendido'` |
| `created_at` | `timestamptz` | |

## Relacionamentos

- `auth.users` **1:1** `profiles`
- `pedidos` **1:N** `itens_pedido`
- `itens_cardapio` **1:N** `itens_pedido`
- `chamados` independentes (só identificam a mesa neste MVP)

## Diagrama ER

```mermaid
erDiagram
  profiles {
    uuid id PK
    text nome
    text role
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

## Por quê

- `profiles.role` separa login de papel (Auth vs autorização).
- `preco_unitario` congela o preço no pedido.
- `chamados` simples evitam misturar "ajuda" com comida.
