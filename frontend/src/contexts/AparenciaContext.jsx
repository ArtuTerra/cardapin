import { createContext, useContext, useEffect } from 'react'
import { useQuery } from '@tanstack/react-query'
import { hexValido, lerConfiguracao } from '../services/configuracoes.js'

const AparenciaContext = createContext(null)

function aplicarCor(nome, valor) {
  const raiz = document.documentElement
  if (hexValido(valor)) raiz.style.setProperty(nome, valor)
  else raiz.style.removeProperty(nome)
}

export function AparenciaProvider({ children }) {
  const consulta = useQuery({
    queryKey: ['configuracoes'],
    queryFn: lerConfiguracao,
  })

  useEffect(() => {
    const dados = consulta.data
    if (!dados) return undefined
    aplicarCor('--color-oliva', dados.cor_primaria)
    aplicarCor('--color-faixa', dados.cor_destaque)
    aplicarCor('--color-mesa', dados.cor_fundo)
    return undefined
  }, [consulta.data])

  return <AparenciaContext.Provider value={consulta}>{children}</AparenciaContext.Provider>
}

// oxlint-disable-next-line react/only-export-components
export function useAparencia() {
  const contexto = useContext(AparenciaContext)
  if (!contexto) {
    throw new Error('useAparencia só funciona dentro de AparenciaProvider.')
  }
  return contexto
}
