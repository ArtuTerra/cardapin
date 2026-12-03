import { exigirSupabase } from './supabase.js'

export async function entrar(email, senha) {
  const cliente = exigirSupabase()
  const { data, error } = await cliente.auth.signInWithPassword({
    email,
    password: senha,
  })
  if (error) throw error
  return data
}

export async function cadastrar(email, senha, nome) {
  const cliente = exigirSupabase()
  const { data, error } = await cliente.auth.signUp({
    email,
    password: senha,
    options: { data: { nome } },
  })
  if (error) throw error
  return data
}

export async function sair() {
  const cliente = exigirSupabase()
  const { error } = await cliente.auth.signOut()
  if (error) throw error
}

export async function buscarPerfil(uid) {
  const cliente = exigirSupabase()
  const { data, error } = await cliente
    .from('profiles')
    .select('id, nome, role')
    .eq('id', uid)
    .single()
  if (error) throw error
  return data
}
