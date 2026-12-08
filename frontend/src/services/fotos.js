import { exigirSupabase } from './supabase.js'

const BALDE = 'fotos-cardapio'
const TIPOS = new Set(['image/jpeg', 'image/png', 'image/webp'])
const MAXIMO = 5 * 1024 * 1024

export function validarFoto(arquivo) {
  if (!arquivo) return ''
  if (!TIPOS.has(arquivo.type)) return 'Use uma foto JPG, PNG ou WebP.'
  if (arquivo.size > MAXIMO) return 'A foto precisa ter no máximo 5 MB.'
  return ''
}

export async function enviarFoto(arquivo) {
  const supabase = exigirSupabase()
  const extensao = arquivo.type === 'image/png' ? 'png' : arquivo.type === 'image/webp' ? 'webp' : 'jpg'
  const caminho = `${crypto.randomUUID()}.${extensao}`
  const { error } = await supabase.storage.from(BALDE).upload(caminho, arquivo, {
    contentType: arquivo.type,
    cacheControl: '3600',
    upsert: false,
  })
  if (error) throw error
  const { data } = supabase.storage.from(BALDE).getPublicUrl(caminho)
  return data.publicUrl
}

export function caminhoDaFoto(url) {
  if (typeof url !== 'string') return null
  const marca = `/${BALDE}/`
  const indice = url.indexOf(marca)
  if (indice < 0) return null
  return decodeURIComponent(url.slice(indice + marca.length).split('?')[0])
}

export async function apagarFoto(url) {
  const caminho = caminhoDaFoto(url)
  if (!caminho) return
  const supabase = exigirSupabase()
  const { error } = await supabase.storage.from(BALDE).remove([caminho])
  if (error) throw error
}
