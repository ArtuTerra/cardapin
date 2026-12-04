import { useState } from 'react'
import { minutosEspera, textoEspera } from '../services/fila.js'

const botao =
  'inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#3f4f3a] px-4 text-base font-semibold text-[#f6eadb] hover:bg-[#35422f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1c1410] disabled:cursor-not-allowed disabled:opacity-70'

function nomeDoItem(item) {
  const cardapio = item?.itens_cardapio
  if (Array.isArray(cardapio)) return cardapio[0]?.nome || 'Item'
  return cardapio?.nome || 'Item'
}

function ItemPedido({ item, onSalvarQuantidade, salvando }) {
  const nome = nomeDoItem(item)
  const campoId = `qtd-${item.id}`
  const [qtd, setQtd] = useState(String(item.quantidade ?? ''))

  async function salvar(event) {
    event.preventDefault()
    const anterior = String(item.quantidade ?? '')
    try {
      await onSalvarQuantidade(item.id, Number(qtd))
    } catch {
      // A página avisa o erro. O campo volta ao valor que o servidor ainda tem.
      setQtd(anterior)
    }
  }

  return (
    <li className="border-t border-[#1c1410]/15 pt-3 first:border-t-0 first:pt-0">
      <form onSubmit={salvar} noValidate className="flex flex-col gap-2">
        <p className="text-lg leading-snug font-semibold">{nome}</p>
        <div className="flex items-end gap-2">
          <label htmlFor={campoId} className="flex min-w-0 flex-1 flex-col gap-1 text-sm font-medium">
            Quantidade
            <input
              id={campoId}
              name="quantidade"
              type="number"
              inputMode="numeric"
              min="1"
              step="1"
              value={qtd}
              disabled={salvando}
              onChange={(event) => setQtd(event.target.value)}
              className="min-h-[44px] w-full rounded-xl border border-[#1c1410]/25 bg-[#fffaf3] px-3 text-base text-[#1c1410] tabular-nums caret-[#3f4f3a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1c1410]"
            />
          </label>
          <button type="submit" className={botao} disabled={salvando}>
            Salvar
          </button>
        </div>
      </form>
    </li>
  )
}

// Props: { pedido, onSalvarQuantidade, onAtender, salvando }
export default function CartaoPedido({ pedido, onSalvarQuantidade, onAtender, salvando }) {
  const minutos = minutosEspera(pedido.created_at)
  const itens = Array.isArray(pedido.itens_pedido) ? pedido.itens_pedido : []

  return (
    <article className="rounded-2xl bg-[#f6eadb] p-4 shadow-[0_8px_16px_-6px_rgba(28,20,16,0.35)]">
      <h2 className="font-display text-5xl leading-none tracking-[-0.03em] break-words tabular-nums">
        Mesa {pedido.mesa}
      </h2>
      {/* textoEspera devolve "há N min". A partir de 10, o texto "espera longa" entra junto. */}
      <p className="mt-3 text-lg tabular-nums">{textoEspera(pedido.created_at)}</p>
      {minutos >= 10 ? (
        <p className="mt-1 text-base font-semibold text-[#9a3f2f]">espera longa</p>
      ) : null}

      <ul className="mt-4 flex flex-col gap-4">
        {itens.map((item) => (
          <ItemPedido
            key={`${item.id}-${item.quantidade}`}
            item={item}
            salvando={salvando}
            onSalvarQuantidade={onSalvarQuantidade}
          />
        ))}
      </ul>

      <button
        type="button"
        className={`${botao} mt-4 w-full`}
        disabled={salvando}
        onClick={onAtender}
      >
        Marcar atendido
      </button>
    </article>
  )
}
