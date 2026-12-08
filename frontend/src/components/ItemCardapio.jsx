import { useState } from 'react'

// props: o prato, a quantidade neste carrinho e os cliques de somar ou tirar.
export default function ItemCardapio({ item, quantidade, onAdicionar, onDiminuir, indice = 0 }) {
  const [aberto, setAberto] = useState(false)
  const descricao = item.descricao?.trim() ?? ''
  const noCarrinho = quantidade > 0

  return (
    <article className="flex flex-col rounded-2xl bg-papel p-3 shadow-[0_12px_28px_-18px_rgba(28,20,16,0.55)]">
      <div className="flex gap-3">
        <LugarDaFoto nome={item.nome} foto={item.foto_url} novo={item.novo === true} indice={indice} />
        <div className="min-w-0 flex-1">
          <h3 className="text-lg font-semibold leading-tight break-words">{item.nome}</h3>
          {descricao ? (
            <p className={`mt-1 text-base leading-snug text-tinta/80 ${aberto ? '' : 'line-clamp-2'}`}>
              {descricao}
            </p>
          ) : (
            <p className="mt-1 text-base leading-snug text-tinta/70">Sem descrição.</p>
          )}
          {descricao ? (
            <button
              type="button"
              className="mt-1 text-base font-semibold text-oliva underline decoration-oliva/40 underline-offset-4"
              aria-expanded={aberto}
              onClick={() => setAberto((atual) => !atual)}
            >
              {aberto ? 'Ver menos' : 'Ver mais'}
            </button>
          ) : null}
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

function LugarDaFoto({ nome, foto, novo, indice }) {
  const letra = (nome?.trim()?.[0] ?? '·').toLocaleUpperCase('pt-BR')
  return (
    <div className="relative h-28 w-36 shrink-0">
      <div className="h-full overflow-hidden rounded-xl bg-oliva">
        {foto ? (
          <img
            src={foto}
            alt=""
            className="foto-pan h-full w-[120%] max-w-none object-cover"
            style={{ animationDelay: `${(indice % 8) * -2}s` }}
          />
        ) : (
          <span className="flex h-full items-center justify-center font-display text-4xl text-papel" aria-hidden="true">
            {letra}
          </span>
        )}
      </div>
      {novo ? (
        <span className="pointer-events-none absolute top-4 -left-3 w-28 -rotate-45 bg-terracota py-1 text-center text-xs font-bold leading-none text-papel">
          Novidade
        </span>
      ) : null}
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
