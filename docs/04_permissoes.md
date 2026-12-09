# 4. Permissões (RLS)

Garantia principal no **banco (Supabase RLS)**. Esconder link e proteger rota no React **não** protegem o dado — quem protege é o RLS.

Helper: função `public.is_admin()` com `SECURITY DEFINER` (lê `profiles.role` do `auth.uid()`).

## Matriz entidade × ação × role

| Entidade | Ação | Anônimo (cliente) | `usuario` | `admin` | Como o RLS garante |
|----------|------|-------------------|-----------|---------|---------------------|
| `profiles` | SELECT | ❌ | próprio | próprio | `id = auth.uid()` |
| `profiles` | INSERT | ❌ | ❌ | ❌ | só trigger em `auth.users` |
| `profiles` | UPDATE | ❌ | próprio (`nome`) | próprio (`nome`) | `id = auth.uid()` + trigger bloqueia mudança de `role` |
| `itens_cardapio` | SELECT | ✅ só `ativo = true` | ✅ todos | ✅ todos | política anon filtrada; autenticado full |
| `itens_cardapio` | INSERT | ❌ | ❌ | ✅ | `is_admin()` |
| `itens_cardapio` | UPDATE | ❌ | ❌ | ✅ | `is_admin()` |
| `itens_cardapio` | DELETE | ❌ | ❌ | ✅ | `is_admin()` |
| `configuracoes` | SELECT | ✅ | ✅ | ✅ | uma linha pública |
| `configuracoes` | UPDATE | ❌ | ❌ | ✅ | `is_admin()` |
| `categorias` | SELECT | ✅ só `ativo = true` | ✅ todos | ✅ todos | igual ao cardápio |
| `categorias` | INSERT/UPDATE/DELETE | ❌ | ❌ | ✅ | `is_admin()` |
| `storage.fotos-cardapio` | SELECT | ✅ | ✅ | ✅ | balde público |
| `storage.fotos-cardapio` | INSERT/UPDATE/DELETE | ❌ | ❌ | ✅ | `is_admin()` |
| `pedidos` | SELECT | ❌ | ✅ | ✅ | `auth.uid() IS NOT NULL` |
| `pedidos` | INSERT | ✅ | ✅ | ✅ | insert da mesa (anon ou logado) |
| `pedidos` | UPDATE | ❌ | ✅ | ✅ | equipe autenticada |
| `pedidos` | DELETE | ❌ | ❌ | ❌ | fora do MVP |
| `itens_pedido` | SELECT | ❌ | ✅ | ✅ | autenticado |
| `itens_pedido` | INSERT | ✅ | ✅ | ✅ | junto com o pedido |
| `itens_pedido` | UPDATE | ❌ | ✅ | ✅ | ajuste de `quantidade` |
| `itens_pedido` | DELETE | ❌ | ❌ | ❌ | fora do MVP |
| `chamados` | SELECT | ❌ | ✅ | ✅ | autenticado |
| `chamados` | INSERT | ✅ | ✅ | ✅ | cliente chama garçom |
| `chamados` | UPDATE | ❌ | ✅ | ✅ | marcar `atendido` |
| `chamados` | DELETE | ❌ | ❌ | ❌ | fora do MVP |

## Notas de implementação

1. RLS ligado em **todas** as tabelas.
2. Políticas por comando (`SELECT` / `INSERT` / `UPDATE` / `DELETE`).
3. Front só com chave **publishable** (`VITE_SUPABASE_PUBLISHABLE_KEY`); nunca `service_role`.
4. Promoção a admin: `UPDATE profiles SET role = 'admin' WHERE ...` no SQL Editor (lá `auth.uid()` é nulo e o trigger libera).
5. Em sala: desativar confirmação de e-mail no Auth (limite de envio trava a turma).

## Por quê RLS e não só o front

Qualquer pessoa pode abrir o DevTools e chamar a API. Se a regra estiver só no React, o cardápio e os pedidos ficam vulneráveis.
