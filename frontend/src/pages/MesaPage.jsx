import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useMutation, useQuery } from '@tanstack/react-query'
import ItemCardapio from '../components/ItemCardapio.jsx'
import Carrinho from '../components/Carrinho.jsx'
import { listarCardapioAtivo } from '../services/cardapio.js'
import { enviarPedido } from '../services/pedidosCliente.js'
import { criarChamado } from '../services/chamados.js'

export default function MesaPage() {
  const { mesa } = useParams()
  const navigate = useNavigate()
  // state: carrinho local, id do prato → quantidade. Não persiste.
  const [carrinho, setCarrinho] = useState({})

  // useQuery: chave ['cardapio']; loading, erro e lista vêm daqui.
  const cardapio = useQuery({
    queryKey: ['cardapio'],
    queryFn: listarCardapioAtivo,
  })

  const itens = cardapio.data ?? []
  const linhas = itens
    .filter((item) => (carrinho[item.id] ?? 0) > 0)
    .map((item) => ({
      id: item.id,
      nome: item.nome,
      quantidade: carrinho[item.id],
      preco: item.preco,
    }))
  const total = linhas.reduce(
    (soma, linha) => soma + Number(linha.preco) * linha.quantidade,
    0,
  )

  // useMutation: no sucesso troca de rota; no erro o state do carrinho fica.
  const pedido = useMutation({
    mutationFn: enviarPedido,
    onSuccess: (criado) => {
      navigate(`/mesa/${mesa}/confirmado`, { state: { pedidoId: criado.id } })
    },
  })

  function adicionar(id) {
    setCarrinho((atual) => ({
      ...atual,
      [id]: (atual[id] ?? 0) + 1,
    }))
  }

  function diminuir(id) {
    setCarrinho((atual) => {
      const proxima = (atual[id] ?? 0) - 1
      if (proxima <= 0) {
        const resto = { ...atual }
        delete resto[id]
        return resto
      }
      return { ...atual, [id]: proxima }
    })
  }

  function enviar() {
    pedido.mutate({
      mesa,
      itens: linhas.map((linha) => ({
        item_cardapio_id: linha.id,
        quantidade: linha.quantidade,
        // Preço histórico: copia item.preco neste clique.
        preco_unitario: linha.preco,
      })),
    })
  }

  return (
    <main className="min-h-screen bg-[#e4d0b4] text-[#1c1410] antialiased selection:bg-[#3f4f3a] selection:text-[#f6eadb]">
      <style>{`
        @keyframes cardapio-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @media (prefers-reduced-motion: reduce) {
          .cardapio-lista { animation: none !important; }
        }
      `}</style>
      <div className="mx-auto max-w-lg px-4 py-8">
        <header>
          <h1 className="text-[2rem] font-semibold leading-tight tracking-tight">Cardápio</h1>
          <p className="mt-2 text-lg leading-snug">Mesa {mesa}</p>
          <div className="mt-4">
            <ChamarGarcom mesa={mesa} />
          </div>
        </header>

        {cardapio.isPending ? (
          <p role="status" className="mt-8 text-lg">
            Carregando o cardápio…
          </p>
        ) : null}

        {cardapio.isError ? (
          <div role="alert" className="mt-8 rounded-[14px] bg-[#f6eadb] p-4">
            <p className="text-lg leading-relaxed text-[#9a3f2f]">
              Não foi possível carregar o cardápio.
            </p>
            <button
              type="button"
              className="mt-4 inline-flex min-h-11 cursor-pointer items-center justify-center rounded-xl bg-[#3f4f3a] px-4 text-base font-medium text-[#f6eadb] hover:bg-[#354232] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1c1410]"
              onClick={() => cardapio.refetch()}
            >
              Tentar novamente
            </button>
          </div>
        ) : null}

        {cardapio.isSuccess && itens.length === 0 ? (
          <p className="mt-8 text-lg leading-relaxed">Nenhum prato ativo no cardápio.</p>
        ) : null}

        {cardapio.isSuccess && itens.length > 0 ? (
          <ul
            className="cardapio-lista mt-8 flex flex-col gap-3"
            style={{ animation: 'cardapio-in 0.4s ease-out' }}
          >
            {itens.map((item) => (
              <li key={item.id}>
                <ItemCardapio
                  item={item}
                  quantidade={carrinho[item.id] ?? 0}
                  onAdicionar={() => adicionar(item.id)}
                  onDiminuir={() => diminuir(item.id)}
                />
              </li>
            ))}
          </ul>
        ) : null}

        {cardapio.isSuccess && itens.length > 0 ? (
          <Carrinho
            linhas={linhas}
            total={total}
            enviando={pedido.isPending}
            erro={
              pedido.isError
                ? (pedido.error?.message ?? 'Não foi possível enviar o pedido.')
                : null
            }
            onEnviar={enviar}
          />
        ) : null}
      </div>
    </main>
  )
}

function ChamarGarcom({ mesa }) {
  // useMutation: cria o chamado e mostra o texto de sucesso ou a falha.
  const chamado = useMutation({
    mutationFn: () => criarChamado(mesa),
  })

  return (
    <div>
      <button
        type="button"
        className="inline-flex min-h-11 cursor-pointer items-center justify-center rounded-xl border border-[#3f4f3a] px-4 text-base font-medium text-[#3f4f3a] hover:bg-[#3f4f3a] hover:text-[#f6eadb] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1c1410] disabled:cursor-not-allowed disabled:opacity-40"
        onClick={() => chamado.mutate()}
        disabled={chamado.isPending}
      >
        Chamar garçom
      </button>
      {chamado.isSuccess ? (
        <p role="status" className="mt-2 text-base leading-relaxed text-[#3f4f3a]">
          Garçom chamado nesta mesa.
        </p>
      ) : null}
      {chamado.isError ? (
        <p role="alert" className="mt-2 bg-[#f6eadb] px-3 py-2 text-base leading-relaxed text-[#9a3f2f]">
          {chamado.error?.message || 'Não foi possível chamar o garçom.'}
        </p>
      ) : null}
    </div>
  )
}
