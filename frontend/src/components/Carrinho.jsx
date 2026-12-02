// props: linhas do pedido local, total já somado, e o clique de enviar.
export default function Carrinho({ linhas, total, enviando, erro, onEnviar }) {
  const vazio = linhas.length === 0

  return (
    <section aria-label="Carrinho" className="mt-8 rounded-[14px] bg-[#f6eadb] p-4 shadow-[0_12px_28px_-18px_rgba(28,20,16,0.8)]">
      <h2 className="text-xl font-semibold leading-tight">Seu pedido</h2>
      {vazio ? (
        <p className="mt-3 text-base leading-relaxed">Nenhum item selecionado.</p>
      ) : (
        <ul className="mt-3 flex flex-col gap-3">
          {linhas.map((linha) => (
            <li key={linha.id} className="flex items-baseline justify-between gap-3">
              <p className="min-w-0 font-medium leading-tight break-words">{linha.nome}</p>
              <p className="shrink-0 text-base tabular-nums">
                {linha.quantidade} × {formatarPreco(linha.preco)}
              </p>
            </li>
          ))}
        </ul>
      )}
      <p className="mt-4 flex items-baseline justify-between gap-3 border-t border-[#e4d0b4] pt-3 text-lg font-semibold">
        <span>Total</span>
        <span className="tabular-nums">{formatarPreco(total)}</span>
      </p>
      {erro ? (
        <p role="alert" className="mt-3 text-base leading-relaxed text-[#9a3f2f]">
          {erro}
        </p>
      ) : null}
      <button
        type="button"
        className="mt-4 inline-flex min-h-11 w-full cursor-pointer items-center justify-center rounded-xl bg-[#3f4f3a] px-4 text-base font-medium text-[#f6eadb] hover:bg-[#354232] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1c1410] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-[#3f4f3a]"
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
