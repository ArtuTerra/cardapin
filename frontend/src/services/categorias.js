import { exigirSupabase } from './supabase.js'

const colunas = 'id, nome, descricao, icone, ordem, ativo'

export async function listarCategorias() {
  const supabase = exigirSupabase()
  const { data, error } = await supabase
    .from('categorias')
    .select(colunas)
    .order('ordem')
    .order('nome')

  if (error) throw error
  return data ?? []
}

export async function listarCategoriasAtivas() {
  const supabase = exigirSupabase()
  const { data, error } = await supabase
    .from('categorias')
    .select('id, nome, descricao, icone, ordem')
    .eq('ativo', true)
    .order('ordem')
    .order('nome')

  if (error) throw error
  return data ?? []
}

export async function criarCategoria({ nome, descricao, icone }) {
  const supabase = exigirSupabase()
  const existentes = await listarCategorias()
  const ordem = existentes.reduce((maior, item) => Math.max(maior, Number(item.ordem) || 0), 0) + 1
  const { data, error } = await supabase
    .from('categorias')
    .insert({
      nome,
      descricao: descricao || null,
      icone: icone || null,
      ordem,
      ativo: true,
    })
    .select(colunas)
    .single()

  if (error) throw error
  return data
}

export async function atualizarCategoria(id, campos) {
  const supabase = exigirSupabase()
  const { data, error } = await supabase
    .from('categorias')
    .update(campos)
    .eq('id', id)
    .select(colunas)
    .single()

  if (error) throw error
  return data
}
