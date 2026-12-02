// props: o prato, a quantidade neste carrinho e os cliques de somar ou tirar.
export default function ItemCardapio({ item, quantidade, onAdicionar, onDiminuir }) {
  const noCarrinho = quantidade > 0

  return (
    <article className="rounded-[14px] bg-[#f6eadb] p-4 shadow-[0_12px_28px_-18px_rgba(28,20,16,0.8)]">
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="min-w-0 text-lg font-semibold leading-tight break-words">
          {item.nome}
        </h2>
        <p className="shrink-0 text-lg font-semibold text-[#3f4f3a] tabular-nums">
          {formatarPreco(item.preco)}
        </p>
      </div>
      {item.descricao ? (
        <p className="mt-2 text-base leading-relaxed">{item.descricao}</p>
      ) : null}
      {noCarrinho ? (
        <div
          className="mt-4 flex items-center justify-between"
          role="group"
          aria-label={`Quantidade de ${item.nome}`}
        >
          <button
            type="button"
            className={botaoPasso}
            onClick={onDiminuir}
            aria-label={`Diminuir ${item.nome}`}
          >
            −
          </button>
          <span className="min-w-8 text-center text-lg font-semibold tabular-nums" aria-live="polite">
            {quantidade}
          </span>
          <button
            type="button"
            className={botaoPasso}
            onClick={onAdicionar}
            aria-label={`Aumentar ${item.nome}`}
          >
            +
          </button>
        </div>
      ) : (
        <button type="button" className={`${botaoAcao} mt-4 w-full`} onClick={onAdicionar}>
          Adicionar
        </button>
      )}
    </article>
  )
}

function formatarPreco(valor) {
  return Number(valor).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  })
}

const botaoAcao =
  'inline-flex min-h-11 cursor-pointer items-center justify-center rounded-xl bg-[#3f4f3a] px-4 text-base font-medium text-[#f6eadb] hover:bg-[#354232] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1c1410]'

const botaoPasso =
  'inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-xl bg-[#3f4f3a] px-3 text-lg font-medium text-[#f6eadb] hover:bg-[#354232] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1c1410]'
