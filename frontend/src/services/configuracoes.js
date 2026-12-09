import { exigirSupabase } from './supabase.js'

const colunas = 'id, nome_restaurante, logo_url, banner_url, cor_primaria, cor_destaque, cor_fundo, updated_at'

export const CORES_PADRAO = {
  cor_primaria: '#3f4f3a',
  cor_destaque: '#3f4f3a',
  cor_fundo: '#e4d0b4',
  texto_sobre_primaria: '#f6eadb',
}

export async function lerConfiguracao() {
  const supabase = exigirSupabase()
  const { data, error } = await supabase
    .from('configuracoes')
    .select(colunas)
    .eq('id', 1)
    .maybeSingle()

  if (error) throw error
  return data
}

export async function salvarConfiguracao(campos) {
  const supabase = exigirSupabase()
  const { data, error } = await supabase
    .from('configuracoes')
    .update({ ...campos, updated_at: new Date().toISOString() })
    .eq('id', 1)
    .select(colunas)
    .single()

  if (error) throw error
  return data
}

export function contraste(hexA, hexB) {
  const lume = (hex) => {
    const n = hex.replace('#', '')
    const canal = (i) => {
      const c = parseInt(n.slice(i, i + 2), 16) / 255
      return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
    }
    return 0.2126 * canal(0) + 0.7152 * canal(2) + 0.0722 * canal(4)
  }
  const a = lume(hexA)
  const b = lume(hexB)
  const claro = Math.max(a, b)
  const escuro = Math.min(a, b)
  return (claro + 0.05) / (escuro + 0.05)
}

export function hexValido(valor) {
  return typeof valor === 'string' && /^#[0-9A-Fa-f]{6}$/.test(valor)
}
