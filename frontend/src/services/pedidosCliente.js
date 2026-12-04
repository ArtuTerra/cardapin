import { exigirSupabase } from './supabase.js'

// Grava o pedido e depois os itens. preco_unitario já vem congelado da tela.
export async function enviarPedido({ mesa, itens }) {
  if (!itens?.length) {
    throw new Error('O carrinho está vazio.')
  }

  const supabase = exigirSupabase()
  // O id nasce aqui. Sem .select(): o anon não tem policy de SELECT em pedidos,
  // e o RETURNING seria recusado pelo RLS.
  const pedidoId = crypto.randomUUID()
  const { error } = await supabase
    .from('pedidos')
    .insert({ id: pedidoId, mesa, status: 'pendente' })

  if (error) throw error

  const { error: erroItens } = await supabase.from('itens_pedido').insert(
    itens.map((item) => ({
      pedido_id: pedidoId,
      item_cardapio_id: item.item_cardapio_id,
      quantidade: item.quantidade,
      preco_unitario: item.preco_unitario,
    })),
  )

  if (erroItens) throw erroItens
  return { id: pedidoId }
}
