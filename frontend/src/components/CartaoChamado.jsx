import { useState } from 'react'
import { minutosEspera } from '../services/fila.js'

const botao =
  'inline-flex min-h-[44px] w-full items-center justify-center rounded-xl bg-[#3f4f3a] px-4 text-base font-semibold text-[#f6eadb] hover:bg-[#35422f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1c1410] disabled:cursor-not-allowed disabled:opacity-70'

// Props: { chamado, espera, onAtender }
export default function CartaoChamado({ chamado, espera, onAtender }) {
  const minutos = minutosEspera(chamado.created_at)
  const [ocupado, setOcupado] = useState(false)

  async function atender() {
    setOcupado(true)
    try {
      await onAtender()
    } catch {
      // A página mostra o erro da mutation. Aqui o botão só espera o fim.
    } finally {
      setOcupado(false)
    }
  }

  return (
    <article className="rounded-2xl bg-[#f6eadb] p-4 shadow-[0_8px_16px_-6px_rgba(28,20,16,0.35)]">
      <h2 className="font-display text-5xl leading-none tracking-[-0.03em] break-words tabular-nums">
        Mesa {chamado.mesa}
      </h2>
      <p className="mt-3 text-lg tabular-nums">{espera}</p>
      {minutos >= 10 ? (
        <p className="mt-1 text-base font-semibold text-[#9a3f2f]">espera longa</p>
      ) : null}
      <button type="button" className={`${botao} mt-4`} disabled={ocupado} onClick={atender}>
        Marcar atendido
      </button>
    </article>
  )
}
