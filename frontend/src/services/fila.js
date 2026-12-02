// A tela não fala com o Supabase. Estas funções leem e gravam a fila.
// supabase.js é de outro módulo: aqui só exigimos o cliente.
import { exigirSupabase } from './supabase.js'

// Minutos inteiros desde created_at. Se o relógio estiver no futuro, o mínimo é 0.
export function minutosEspera(created_at) {
  const inicio = new Date(created_at).getTime()
  if (Number.isNaN(inicio)) return 0
  return Math.max(0, Math.floor((Date.now() - inicio) / 60000))
}

// textoEspera(created_at) → "há N min"
export function textoEspera(created_at) {
  return `há ${minutosEspera(created_at)} min`
}

export async function listarPedidosPendentes() {
  const supabase = await exigirSupabase()
  const { data, error } = await supabase
    .from('pedidos')
    .select(`
  id, mesa, status, created_at,
  itens_pedido (
    id, quantidade, preco_unitario,
    itens_cardapio ( nome )
  )
`)
    .eq('status', 'pendente')
    .order('created_at', { ascending: true })

  // Se a query falhar, o erro sobe. A tela não trata isso como lista vazia.
  if (error) throw error
  return data ?? []
}

export async function atualizarQuantidade(itemPedidoId, quantidade) {
  const quantidadeInteira = Number(quantidade)
  if (!Number.isInteger(quantidadeInteira) || quantidadeInteira <= 0) {
    throw new Error('A quantidade precisa ser um número inteiro maior que zero.')
  }

  const supabase = await exigirSupabase()
  const { error } = await supabase
    .from('itens_pedido')
    .update({ quantidade: quantidadeInteira })
    .eq('id', itemPedidoId)

  if (error) throw error
}

export async function atenderPedido(pedidoId) {
  const supabase = await exigirSupabase()
  const { error } = await supabase
    .from('pedidos')
    .update({ status: 'atendido' })
    .eq('id', pedidoId)

  if (error) throw error
}

export async function listarChamadosPendentes() {
  const supabase = await exigirSupabase()
  const { data, error } = await supabase
    .from('chamados')
    .select('id, mesa, status, created_at')
    .eq('status', 'pendente')
    .order('created_at', { ascending: true })

  if (error) throw error
  return data ?? []
}

export async function atenderChamado(id) {
  const supabase = await exigirSupabase()
  const { error } = await supabase
    .from('chamados')
    .update({ status: 'atendido' })
    .eq('id', id)

  if (error) throw error
}
