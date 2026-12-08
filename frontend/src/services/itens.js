import { exigirSupabase } from './supabase.js'

const colunas = 'id, nome, descricao, preco, ativo, categoria_id, foto_url, novo'

export async function listarItens() {
  const supabase = exigirSupabase()
  const { data, error } = await supabase
    .from('itens_cardapio')
    .select(colunas)
    .order('nome')

  if (error) throw error
  return data
}

export async function buscarItem(id) {
  const supabase = exigirSupabase()
  const { data, error } = await supabase
    .from('itens_cardapio')
    .select(colunas)
    .eq('id', id)
    .maybeSingle()

  if (error) throw error
  return data
}

export async function criarItem({ nome, descricao, preco, ativo, categoria_id, foto_url, novo }) {
  const supabase = exigirSupabase()
  const { data, error } = await supabase
    .from('itens_cardapio')
    .insert({ nome, descricao, preco, ativo, categoria_id, foto_url, novo })
    .select(colunas)
    .single()

  if (error) throw error
  return data
}

export async function atualizarItem(id, campos) {
  const supabase = exigirSupabase()
  const { data, error } = await supabase
    .from('itens_cardapio')
    .update(campos)
    .eq('id', id)
    .select(colunas)
    .single()

  if (error) throw error
  return data
}

export async function excluirItem(id) {
  const supabase = exigirSupabase()
  const { data, error } = await supabase
    .from('itens_cardapio')
    .delete()
    .eq('id', id)

  if (error) throw error
  return data
}
