import { exigirSupabase } from './supabase.js'

// Grava o pedido e depois os itens. preco_unitario já vem congelado da tela.
export async function enviarPedido({ mesa, itens }) {
  if (!itens?.length) {
    throw new Error('O carrinho está vazio.')
  }

  const supabase = exigirSupabase()
  const { data: pedido, error } = await supabase
    .from('pedidos')
    .insert({ mesa, status: 'pendente' })
    .select('id')
    .single()

  if (error) throw error

  const { error: erroItens } = await supabase.from('itens_pedido').insert(
    itens.map((item) => ({
      pedido_id: pedido.id,
      item_cardapio_id: item.item_cardapio_id,
      quantidade: item.quantidade,
      preco_unitario: item.preco_unitario,
    })),
  )

  if (erroItens) throw erroItens
  return pedido
}
