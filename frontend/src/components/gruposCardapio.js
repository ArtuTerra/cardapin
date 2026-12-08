// Agrupamento só da tela. O banco não tem categoria: o prato continua
// o mesmo registro, e a coluna da esquerda só organiza a leitura.
export const CATEGORIAS = [
  { id: 'destaques', rotulo: 'Destaques', subtitulo: 'Da casa', frase: 'O que a cozinha manda primeiro.' },
  { id: 'entradas', rotulo: 'Entradas', subtitulo: 'Para começar', frase: 'Porções para abrir a mesa.' },
  { id: 'pratos', rotulo: 'Pratos', subtitulo: 'No prato', frase: 'O centro da refeição.' },
  { id: 'sobremesas', rotulo: 'Sobremesas', subtitulo: 'Doces', frase: 'Para fechar sem pressa.' },
  { id: 'bebidas', rotulo: 'Bebidas', subtitulo: 'No copo', frase: 'Para acompanhar o prato.' },
]

export function categoriaDoItem(item) {
  const texto = `${item?.nome ?? ''} ${item?.descricao ?? ''}`.toLocaleLowerCase('pt-BR')
  if (/(refrigerante|suco|água|agua|cerveja|vinho|drink|lata|café|cafe)/.test(texto)) return 'bebidas'
  if (/(sobremesa|doce|pudim|brownie|sorvete|açaí|acai|bolo)/.test(texto)) return 'sobremesas'
  if (/(batata|entrada|porção|porcao|pastel|bruschetta|frita)/.test(texto)) return 'entradas'
  return 'pratos'
}

export function itensDaCategoria(itens, categoriaId) {
  if (categoriaId === 'destaques') return itens
  return itens.filter((item) => categoriaDoItem(item) === categoriaId)
}
