// props: linhas do pedido local, total já somado, e o clique de enviar.
export default function Carrinho({ linhas, total, enviando, erro, onEnviar, onFechar }) {
  const vazio = linhas.length === 0

  return (
    <section aria-label="Carrinho" className="flex h-full flex-col bg-papel p-5">
      <div className="flex items-start justify-between gap-3">
        <h2 className="font-display text-3xl leading-none">Carrinho</h2>
        <button
          type="button"
          className="inline-flex min-h-11 items-center px-2 text-base font-semibold underline decoration-tinta/30 underline-offset-4"
          onClick={onFechar}
        >
          Fechar
        </button>
      </div>
      {vazio ? (
        <p className="mt-6 text-lg leading-relaxed">Nenhum item selecionado.</p>
      ) : (
        <ul className="mt-6 flex flex-col gap-3">
          {linhas.map((linha) => (
            <li key={linha.id} className="flex items-baseline justify-between gap-3 border-b border-mesa pb-3">
              <p className="min-w-0 font-medium leading-tight break-words">{linha.nome}</p>
              <p className="shrink-0 text-base tabular-nums">
                {linha.quantidade} × {formatarPreco(linha.preco)}
              </p>
            </li>
          ))}
        </ul>
      )}
      <p className="mt-auto flex items-baseline justify-between gap-3 pt-6 text-lg font-semibold">
        <span>Total</span>
        <span className="tabular-nums">{formatarPreco(total)}</span>
      </p>
      {erro ? (
        <p role="alert" className="mt-3 text-base leading-relaxed text-terracota">
          {erro}
        </p>
      ) : null}
      <button
        type="button"
        className="mt-4 inline-flex min-h-11 w-full cursor-pointer items-center justify-center rounded-xl bg-oliva px-4 text-base font-semibold text-papel hover:bg-[#354232] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tinta disabled:cursor-not-allowed disabled:opacity-40"
        disabled={vazio || enviando}
        onClick={onEnviar}
      >
        {enviando ? 'Enviando…' : 'Enviar pedido'}
      </button>
    </section>
  )
}

function formatarPreco(valor) {
  return Number(valor).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  })
}
