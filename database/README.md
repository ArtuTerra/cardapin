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

As policies de INSERT do anon já estão no `schema.sql` desde o primeiro commit. Se o banco ao vivo ficou para trás, rode só [`migrations/20261204_rls_insert_cliente.sql`](migrations/20261204_rls_insert_cliente.sql). Ele recria essas policies. Não rode o `schema.sql` inteiro de novo.

Categorias, foto e novidade: no banco que já existe, rode [`migrations/20261208_categorias_fotos.sql`](migrations/20261208_categorias_fotos.sql). Um projeto novo já recebe isso no `schema.sql`.

Aparência (nome, logo, faixa e cores): rode [`migrations/20261209_tema_banner_logo.sql`](migrations/20261209_tema_banner_logo.sql). O `schema.sql` também já cria a tabela.
