-- Reaplica só as policies de INSERT que já estão em database/schema.sql.
-- Elas existem no arquivo desde o primeiro commit (19c03a7, 2026-11-30).
-- O commit 3dea807 não mudou essas policies: só criou profiles antes de
-- is_admin() e gravou os GRANT. Não rode o schema.sql inteiro de novo.
--
-- Este script não apaga linha e não dá DROP em tabela.
-- Não abre SELECT nem UPDATE para anon. O SELECT continua só para
-- authenticated. O app deixa de usar INSERT ... RETURNING por causa disso.
--
-- Se você chegou a criar as policies pedidos_insert_mesa,
-- itens_pedido_insert_cardapio_ativo ou chamados_insert_mesa, elas saem
-- aqui para não ficarem somadas (OR) com a policy do repositório.

DROP POLICY IF EXISTS "pedidos_insert_all" ON public.pedidos;
DROP POLICY IF EXISTS "pedidos_insert_mesa" ON public.pedidos;
CREATE POLICY "pedidos_insert_all"
  ON public.pedidos FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

DROP POLICY IF EXISTS "itens_pedido_insert_all" ON public.itens_pedido;
DROP POLICY IF EXISTS "itens_pedido_insert_cardapio_ativo" ON public.itens_pedido;
CREATE POLICY "itens_pedido_insert_all"
  ON public.itens_pedido FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

DROP POLICY IF EXISTS "chamados_insert_all" ON public.chamados;
DROP POLICY IF EXISTS "chamados_insert_mesa" ON public.chamados;
CREATE POLICY "chamados_insert_all"
  ON public.chamados FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);
