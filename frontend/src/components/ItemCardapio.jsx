import { useLayoutEffect, useRef, useState } from 'react'

// props: o prato, a quantidade neste carrinho e os cliques de somar ou tirar.
export default function ItemCardapio({ item, quantidade, onAdicionar, onDiminuir }) {
  const descricao = item.descricao?.trim() ?? ''
  const noCarrinho = quantidade > 0

  return (
    <article className="flex flex-col rounded-2xl bg-papel p-3 shadow-[0_12px_28px_-18px_rgba(28,20,16,0.55)]">
      <div className="flex gap-3">
        <LugarDaFoto nome={item.nome} foto={item.foto_url} novo={item.novo === true} />
        <div className="min-w-0 flex-1">
          <h3 className="text-lg font-semibold leading-tight break-words">{item.nome}</h3>
          <Descricao texto={descricao} />
        </div>
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-lg font-semibold tabular-nums">{formatarPreco(item.preco)}</p>
        {noCarrinho ? (
          <div className="flex items-center gap-2" role="group" aria-label={`Quantidade de ${item.nome}`}>
            <button type="button" className={botaoPasso} onClick={onDiminuir} aria-label={`Diminuir ${item.nome}`}>
              −
            </button>
            <span className="min-w-6 text-center text-lg font-semibold tabular-nums" aria-live="polite">
              {quantidade}
            </span>
            <button type="button" className={botaoPasso} onClick={onAdicionar} aria-label={`Aumentar ${item.nome}`}>
              +
            </button>
          </div>
        ) : (
          <button type="button" className={botaoAcao} onClick={onAdicionar}>
            Adicionar ao carrinho
          </button>
        )}
      </div>
    </article>
  )
}

function Descricao({ texto }) {
  const ref = useRef(null)
  const [aberto, setAberto] = useState(false)
  const [estoura, setEstoura] = useState(false)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el || !texto) return undefined
    const medir = () => {
      if (aberto) return
      const copia = el.cloneNode(true)
      copia.classList.remove('line-clamp-2')
      copia.style.position = 'absolute'
      copia.style.visibility = 'hidden'
      copia.style.pointerEvents = 'none'
      copia.style.width = `${el.clientWidth}px`
      copia.style.display = 'block'
      copia.style.webkitLineClamp = 'unset'
      el.parentElement.appendChild(copia)
      const cheia = copia.scrollHeight
      copia.remove()
      setEstoura(cheia > el.clientHeight + 1)
    }
    medir()
    const obs = new ResizeObserver(medir)
    obs.observe(el)
    document.fonts?.ready.then(medir)
    return () => obs.disconnect()
  }, [texto, aberto])

  if (!texto) return <p className="mt-1 text-base leading-snug text-tinta/80">Sem descrição.</p>

  return (
    <>
      <p ref={ref} className={`mt-1 text-base leading-snug text-tinta/80 ${aberto ? '' : 'line-clamp-2'}`}>
        {texto}
      </p>
      {estoura ? (
        <button
          type="button"
          className="mt-1 text-base font-semibold text-oliva underline decoration-oliva/40 underline-offset-4"
          aria-expanded={aberto}
          onClick={() => setAberto((atual) => !atual)}
        >
          {aberto ? 'Ver menos' : 'Ver mais'}
        </button>
      ) : null}
    </>
  )
}

function LugarDaFoto({ nome, foto, novo }) {
  const letra = (nome?.trim()?.[0] ?? '·').toLocaleUpperCase('pt-BR')
  return (
    <div className="relative h-28 w-36 shrink-0 overflow-hidden rounded-xl bg-oliva">
      {foto ? (
        <img
          src={foto}
          alt=""
          className="foto-pan absolute inset-y-0 left-0 h-full w-[120%] max-w-none object-cover"
        />
      ) : (
        <span className="absolute inset-0 flex items-center justify-center font-display text-4xl text-papel" aria-hidden="true">
          {letra}
        </span>
      )}
      {novo ? <span className="faixa-novidade">Novo</span> : null}
    </div>
  )
}

function formatarPreco(valor) {
  return Number(valor).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  })
}

const botaoAcao =
  'inline-flex min-h-11 cursor-pointer items-center justify-center rounded-xl bg-oliva px-4 text-base font-semibold text-papel hover:bg-[#354232] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tinta'

const botaoPasso =
  'inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-xl bg-oliva px-3 text-lg font-semibold text-papel hover:bg-[#354232] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tinta'
