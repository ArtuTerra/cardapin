import { exigirSupabase } from './supabase.js'

// Só cria o chamado. A fila da equipe não entra aqui.
export async function criarChamado(mesa) {
  const supabase = exigirSupabase()
  const { data, error } = await supabase
    .from('chamados')
    .insert({ mesa, status: 'pendente' })
    .select('id')
    .single()

  if (error) throw error
  return data
}
