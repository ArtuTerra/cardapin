import { exigirSupabase } from './supabase.js'

// Só cria o chamado. Sem .select(): o anon não lê a fila, e o RETURNING
// faria o Postgres recusar a linha (policy de SELECT).
export async function criarChamado(mesa) {
  const supabase = exigirSupabase()
  const { error } = await supabase
    .from('chamados')
    .insert({ mesa, status: 'pendente' })

  if (error) throw error
}
