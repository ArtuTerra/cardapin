# Database

Arquivo único do PROMPT 2:

- [`schema.sql`](schema.sql) — tabelas, trigger de `profiles`, `is_admin()`, RLS, seed de itens

## Passos na aula

1. Criar projeto no Supabase.
2. SQL Editor → colar `schema.sql` → Run.
3. Auth → desativar confirmação de e-mail.
4. Depois do primeiro cadastro no app, promover admin (SQL no cabeçalho do `schema.sql`).

Modelo: [`docs/03_modelo_dados.md`](../docs/03_modelo_dados.md)  
Permissões: [`docs/04_permissoes.md`](../docs/04_permissoes.md)

No projeto que já rodou o `schema.sql`, execute também [`migrations/20261204_rls_insert_cliente.sql`](migrations/20261204_rls_insert_cliente.sql). Ele troca o INSERT aberto de `pedidos`, `itens_pedido` e `chamados` por uma policy de mesa válida e item ativo. Não cria SELECT para o anon.
