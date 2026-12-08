import { exigirSupabase } from './supabase.js'

// useQuery chama esta função. Ela só lê pratos ativos.
export async function listarCardapioAtivo() {
  const supabase = exigirSupabase()
  const { data, error } = await supabase
    .from('itens_cardapio')
    .select('id, nome, descricao, preco, ativo, categoria_id, foto_url, novo')
    .eq('ativo', true)
    .order('nome')

  if (error) throw error
  return data
}
