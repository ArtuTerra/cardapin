import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import CartaoPedido from '../components/CartaoPedido.jsx'
import {
  atenderPedido,
  atualizarQuantidade,
  listarPedidosPendentes,
} from '../services/fila.js'

const botao =
  'inline-flex min-h-[44px] w-full items-center justify-center rounded-xl bg-[#3f4f3a] px-4 text-base font-semibold text-[#f6eadb] hover:bg-[#35422f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1c1410]'

function pedidoEstaSalvando(pedido, salvarQuantidade, atender) {
  const itemId = salvarQuantidade.variables?.itemPedidoId
  const salvandoItem =
    salvarQuantidade.isPending &&
    (pedido.itens_pedido ?? []).some((item) => item.id === itemId)
  const salvandoPedido = atender.isPending && atender.variables === pedido.id
  return salvandoItem || salvandoPedido
}

export default function EquipePage() {
  const queryClient = useQueryClient()

  // useQuery lê a fila. refetchInterval busca de novo a cada 8 segundos.
  const fila = useQuery({
    queryKey: ['pedidos-pendentes'],
    queryFn: listarPedidosPendentes,
    refetchInterval: 8000,
  })

  function atualizarFila() {
    // Depois de gravar, a lista pendente é pedida de novo.
    queryClient.invalidateQueries({ queryKey: ['pedidos-pendentes'] })
  }

  // useMutation grava a quantidade do item.
  const salvarQuantidade = useMutation({
    mutationFn: ({ itemPedidoId, quantidade }) => atualizarQuantidade(itemPedidoId, quantidade),
    onSuccess: atualizarFila,
  })

  // useMutation marca o pedido como atendido. Ele sai dos pendentes.
  const atender = useMutation({
    mutationFn: atenderPedido,
    onSuccess: atualizarFila,
  })

  const pedidos = Array.isArray(fila.data) ? fila.data : []
  const temDados = Array.isArray(fila.data)
  const carregando = !temDados && (fila.status === 'pending' || fila.status === 'loading')
  const erroAcao = salvarQuantidade.error || atender.error

  return (
    <main className="min-h-screen bg-[#e4d0b4] text-[#1c1410] antialiased selection:bg-[#3f4f3a] selection:text-[#f6eadb]">
      <div className="mx-auto flex w-full max-w-md flex-col gap-4 px-4 py-5">
        <h1 className="font-display text-3xl leading-none tracking-[-0.03em]">Pedidos</h1>

        {carregando ? (
          <p className="text-lg" aria-live="polite">
            Carregando pedidos…
          </p>
        ) : null}

        {fila.isError ? (
          <div role="alert" className="flex flex-col gap-3 rounded-2xl bg-[#f6eadb] p-4">
            <p className="text-lg leading-snug">
              {fila.error?.message || 'Não foi possível carregar os pedidos.'}
            </p>
            <button type="button" className={botao} onClick={() => fila.refetch()}>
              Tentar novamente
            </button>
          </div>
        ) : null}

        {erroAcao ? (
          <p
            role="alert"
            className="rounded-2xl bg-[#f6eadb] px-4 py-3 text-lg leading-snug text-[#9a3f2f]"
          >
            {erroAcao.message || 'Não foi possível salvar.'}
          </p>
        ) : null}

        {!carregando && !fila.isError && pedidos.length === 0 ? (
          <p className="text-lg">Nenhum pedido pendente.</p>
        ) : null}

        {temDados
          ? pedidos.map((pedido) => (
              <CartaoPedido
                key={pedido.id}
                pedido={pedido}
                salvando={pedidoEstaSalvando(pedido, salvarQuantidade, atender)}
                onSalvarQuantidade={(itemPedidoId, quantidade) =>
                  salvarQuantidade.mutateAsync({ itemPedidoId, quantidade })
                }
                onAtender={() => atender.mutate(pedido.id)}
              />
            ))
          : null}
      </div>
    </main>
  )
}
