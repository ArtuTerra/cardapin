-- Cliente da mesa (anon) cria pedido e chamado.
-- Rode este arquivo no SQL Editor do projeto que já está no ar.
-- Não abre SELECT nem UPDATE para anon.
--
-- O app não usa INSERT ... RETURNING nessas tabelas: o anon não pode ler
-- a fila, e o Postgres recusa a linha nova quando o RETURNING não passa
-- na policy de SELECT ("new row violates row-level security policy").
-- Não existe tabela de mesas. Mesa válida = texto curto, já sem espaços.

DROP POLICY IF EXISTS "pedidos_insert_all" ON public.pedidos;
DROP POLICY IF EXISTS "pedidos_insert_mesa" ON public.pedidos;
CREATE POLICY "pedidos_insert_mesa"
  ON public.pedidos FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    mesa = btrim(mesa)
    AND char_length(mesa) BETWEEN 1 AND 32
    AND status = 'pendente'
  );

DROP POLICY IF EXISTS "itens_pedido_insert_all" ON public.itens_pedido;
DROP POLICY IF EXISTS "itens_pedido_insert_cardapio_ativo" ON public.itens_pedido;
CREATE POLICY "itens_pedido_insert_cardapio_ativo"
  ON public.itens_pedido FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    quantidade > 0
    AND preco_unitario >= 0
    AND EXISTS (
      SELECT 1
      FROM public.itens_cardapio AS cardapio
      WHERE cardapio.id = item_cardapio_id
        AND cardapio.ativo = true
    )
  );

DROP POLICY IF EXISTS "chamados_insert_all" ON public.chamados;
DROP POLICY IF EXISTS "chamados_insert_mesa" ON public.chamados;
CREATE POLICY "chamados_insert_mesa"
  ON public.chamados FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    mesa = btrim(mesa)
    AND char_length(mesa) BETWEEN 1 AND 32
    AND status = 'pendente'
  );
