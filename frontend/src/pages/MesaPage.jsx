import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { useMutation, useQuery } from '@tanstack/react-query'
import { IconeCategoria } from '../components/iconesCategoria.jsx'
import ItemCardapio from '../components/ItemCardapio.jsx'
import Carrinho from '../components/Carrinho.jsx'
import { useAparencia } from '../contexts/AparenciaContext.jsx'
import { listarCategoriasAtivas } from '../services/categorias.js'
import { listarCardapioAtivo } from '../services/cardapio.js'
import { enviarPedido } from '../services/pedidosCliente.js'
import { criarChamado } from '../services/chamados.js'

export default function MesaPage() {
  const { mesa } = useParams()
  const aparencia = useAparencia()
  const config = aparencia.data
  const nomeCasa = config?.nome_restaurante?.trim() || 'CardapIn'
  const [carrinho, setCarrinho] = useState({})
  const [avisoPedido, setAvisoPedido] = useState(null)
  const [busca, setBusca] = useState('')
  const [categoriaId, setCategoriaId] = useState('')
  const [carrinhoAberto, setCarrinhoAberto] = useState(false)

  const cardapio = useQuery({
    queryKey: ['cardapio'],
    queryFn: listarCardapioAtivo,
  })
  const categoriasQuery = useQuery({
    queryKey: ['categorias-mesa'],
    queryFn: listarCategoriasAtivas,
  })

  const itens = cardapio.data ?? []
  const semCategoria = itens.some((item) => !item.categoria_id)
  const categorias = [
    ...(categoriasQuery.data ?? []).map((item) => ({
      id: item.id,
      nome: item.nome,
      descricao: item.descricao,
      icone: item.icone,
    })),
    ...(semCategoria ? [{ id: 'sem-categoria', nome: 'Sem categoria' }] : []),
  ]
  const categoria = categorias.find((item) => item.id === categoriaId) ?? categorias[0] ?? null
  const termo = busca.trim().toLocaleLowerCase('pt-BR')
  const daCategoria = !categoria
    ? []
    : categoria.id === 'sem-categoria'
      ? itens.filter((item) => !item.categoria_id)
      : itens.filter((item) => item.categoria_id === categoria.id)
  const visiveis = termo
    ? daCategoria.filter((item) => `${item.nome} ${item.descricao ?? ''}`.toLocaleLowerCase('pt-BR').includes(termo))
    : daCategoria
  const fotoDaFaixa = config?.banner_url || ''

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
  const quantidadeTotal = linhas.reduce((soma, linha) => soma + linha.quantidade, 0)

  const pedido = useMutation({
    mutationFn: enviarPedido,
    onSuccess: () => {
      setCarrinho({})
      setCarrinhoAberto(false)
      setAvisoPedido({ ok: true, texto: 'Pedido enviado para a cozinha.' })
    },
    onError: (falha) => {
      setAvisoPedido({ ok: false, texto: falha?.message || 'Não foi possível enviar o pedido.' })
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
    setAvisoPedido(null)
    pedido.mutate({
      mesa,
      itens: linhas.map((linha) => ({
        item_cardapio_id: linha.id,
        quantidade: linha.quantidade,
        preco_unitario: linha.preco,
      })),
    })
  }

  return (
    <div className="min-h-screen bg-mesa text-tinta antialiased">
      <header className="sticky top-0 z-20 border-b border-tinta/10 bg-papel">
        <div className="flex flex-wrap items-center gap-3 px-4 py-3 lg:flex-nowrap lg:px-6">
          {config?.logo_url ? (
            <img src={config.logo_url} alt={nomeCasa} className="h-10 w-auto max-w-40 object-contain" />
          ) : (
            <p className="font-display text-3xl leading-none tracking-[-0.03em]">{nomeCasa}</p>
          )}
          <form
            className="order-last w-full lg:order-none lg:mx-6 lg:max-w-sm lg:flex-1"
            role="search"
            onSubmit={(event) => event.preventDefault()}
          >
            <label className="flex min-h-11 items-center gap-2 rounded-xl border border-tinta/15 bg-mesa px-3">
              <Icone nome="busca" />
              <span className="sr-only">Buscar no cardápio</span>
              <input
                type="search"
                value={busca}
                onChange={(event) => setBusca(event.target.value)}
                placeholder="Buscar"
                className="w-full bg-transparent text-base text-tinta outline-none placeholder:text-[#5c463c]"
              />
            </label>
          </form>
          <p className="text-base font-semibold">Mesa {mesa}</p>
          <div className="ml-auto flex items-center gap-2 lg:ml-0">
            <ChamarGarcom mesa={mesa} />
            <button
              type="button"
              className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-oliva px-3 text-base font-semibold text-papel"
              onClick={() => setCarrinhoAberto(true)}
            >
              <Icone nome="carrinho" />
              Carrinho
              <span className="tabular-nums">{quantidadeTotal}</span>
            </button>
          </div>
        </div>
      </header>

      <div className="lg:grid lg:min-h-[calc(100vh-4.5rem)] lg:grid-cols-[12rem_minmax(0,1fr)]">
        <nav aria-label="Categorias" className="flex gap-2 overflow-x-auto px-4 py-3 lg:flex-col lg:overflow-visible lg:px-3 lg:py-5">
          {categorias.map((item) => {
            const ativa = categoria?.id === item.id
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={ativa}
                onClick={() => setCategoriaId(item.id)}
                className={`inline-flex min-h-16 min-w-28 shrink-0 flex-col items-center justify-center gap-1 rounded-2xl px-3 text-sm font-semibold lg:min-h-24 lg:w-full ${
                  ativa ? 'border-2 border-oliva bg-papel text-oliva' : 'border border-transparent bg-papel/50 text-tinta'
                }`}
              >
                <IconeCategoria id={item.icone} />
                {item.nome}
              </button>
            )
          })}
        </nav>

        <main className="px-4 pb-10 lg:px-6 lg:py-5">
          <h1 className="sr-only">Cardápio da mesa {mesa}</h1>
          <section className="relative min-h-44 overflow-hidden rounded-2xl bg-faixa text-papel sm:min-h-56">
            {fotoDaFaixa ? (
              <img
                src={fotoDaFaixa}
                alt=""
                className="foto-pan absolute inset-y-0 left-0 h-full w-[120%] max-w-none object-cover"
              />
            ) : null}
            {fotoDaFaixa ? <div className="pointer-events-none absolute inset-0 bg-tinta/55" /> : null}
            <div className="relative flex min-h-44 flex-col justify-end p-6 sm:min-h-56 sm:p-8">
              <h2 className="font-display text-4xl leading-none tracking-[-0.03em] text-balance text-papel sm:text-5xl">
                {categoria?.nome ?? 'Cardápio'}
              </h2>
              {categoria?.descricao?.trim() ? (
                <p className="mt-3 max-w-xl text-lg leading-snug text-papel">{categoria.descricao.trim()}</p>
              ) : null}
            </div>
          </section>

          {cardapio.isPending || categoriasQuery.isPending ? (
            <p role="status" className="mt-8 text-lg">Carregando o cardápio…</p>
          ) : null}

          {categoriasQuery.isError ? (
            <div role="alert" className="mt-8 rounded-2xl bg-papel p-4">
              <p className="text-lg leading-relaxed text-terracota">Não foi possível carregar as categorias.</p>
              <button
                type="button"
                className="mt-4 inline-flex min-h-11 items-center justify-center rounded-xl bg-oliva px-4 text-base font-semibold text-papel"
                onClick={() => categoriasQuery.refetch()}
              >
                Tentar novamente
              </button>
            </div>
          ) : null}

          {cardapio.isError ? (
            <div role="alert" className="mt-8 rounded-2xl bg-papel p-4">
              <p className="text-lg leading-relaxed text-terracota">Não foi possível carregar o cardápio.</p>
              <button
                type="button"
                className="mt-4 inline-flex min-h-11 items-center justify-center rounded-xl bg-oliva px-4 text-base font-semibold text-papel"
                onClick={() => cardapio.refetch()}
              >
                Tentar novamente
              </button>
            </div>
          ) : null}

          {cardapio.isSuccess && categoriasQuery.isSuccess && itens.length === 0 ? (
            <p className="mt-8 text-lg">Nenhum prato ativo no cardápio.</p>
          ) : null}

          {cardapio.isSuccess && categoriasQuery.isSuccess && itens.length > 0 && visiveis.length === 0 ? (
            <p className="mt-8 text-lg">Nenhum prato nesta parte do cardápio.</p>
          ) : null}

          {cardapio.isSuccess && categoriasQuery.isSuccess && visiveis.length > 0 ? (
              <ul className="mt-6 grid grid-cols-1 gap-4 xl:grid-cols-2">
              {visiveis.map((item) => (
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
        </main>
      </div>

      {carrinhoAberto ? (
        <PainelCarrinho onFechar={() => setCarrinhoAberto(false)}>
          <Carrinho
            linhas={linhas}
            total={total}
            enviando={pedido.isPending}
            erro={null}
            onEnviar={enviar}
            onFechar={() => setCarrinhoAberto(false)}
          />
        </PainelCarrinho>
      ) : null}
      {avisoPedido ? (
        <p
          role={avisoPedido.ok ? 'status' : 'alert'}
          className={`fixed bottom-4 left-1/2 z-50 w-[min(24rem,calc(100%-2rem))] -translate-x-1/2 rounded-2xl px-4 py-3 text-center text-base font-semibold shadow-[0_12px_28px_-16px_rgba(28,20,16,0.55)] ${
            avisoPedido.ok ? 'bg-oliva text-papel' : 'bg-papel text-terracota'
          }`}
        >
          {avisoPedido.texto}
        </p>
      ) : null}
    </div>
  )
}

function PainelCarrinho({ onFechar, children }) {
  useEffect(() => {
    function aoTeclar(event) {
      if (event.key === 'Escape') onFechar()
    }
    document.addEventListener('keydown', aoTeclar)
    return () => document.removeEventListener('keydown', aoTeclar)
  }, [onFechar])

  return (
    <div className="fixed inset-0 z-40">
      <button type="button" className="absolute inset-0 bg-tinta/40" aria-label="Fechar carrinho" onClick={onFechar} />
      <div className="absolute inset-y-0 right-0 w-full max-w-md shadow-[0_16px_40px_-20px_rgba(28,20,16,0.6)]">
        {children}
      </div>
    </div>
  )
}

function ChamarGarcom({ mesa }) {
  const chamado = useMutation({
    mutationFn: () => criarChamado(mesa),
  })

  return (
    <div className="relative">
      <button
        type="button"
        className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-oliva px-3 text-base font-semibold text-papel disabled:cursor-not-allowed disabled:opacity-40"
        onClick={() => chamado.mutate()}
        disabled={chamado.isPending}
      >
        <Icone nome="sino" />
        {chamado.isPending ? 'Chamando…' : 'Chamar garçom'}
      </button>
      {chamado.isSuccess ? (
        <p role="status" className="absolute top-full right-0 z-10 mt-1 w-56 rounded-xl bg-papel px-3 py-2 text-sm leading-snug text-oliva shadow-[0_12px_28px_-18px_rgba(28,20,16,0.55)]">
          Garçom chamado nesta mesa.
        </p>
      ) : null}
      {chamado.isError ? (
        <p role="alert" className="absolute top-full right-0 z-10 mt-1 w-56 rounded-xl bg-papel px-3 py-2 text-sm leading-snug text-terracota shadow-[0_12px_28px_-18px_rgba(28,20,16,0.55)]">
          {chamado.error?.message || 'Não foi possível chamar o garçom.'}
        </p>
      ) : null}
    </div>
  )
}

function Icone({ nome }) {
  const props = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: '1.75',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
    className: 'h-6 w-6',
  }
  if (nome === 'busca') {
    return (
      <svg {...props}>
        <circle cx="11" cy="11" r="6" />
        <path d="M16 16l4 4" />
      </svg>
    )
  }
  if (nome === 'carrinho') {
    return (
      <svg {...props}>
        <path d="M4 6h2l2 11h10l2-7H8" />
        <circle cx="10" cy="19" r="1.2" fill="currentColor" stroke="none" />
        <circle cx="17" cy="19" r="1.2" fill="currentColor" stroke="none" />
      </svg>
    )
  }
  if (nome === 'sino') {
    return (
      <svg {...props}>
        <path d="M6 16h12l-1.2-2.2a6 6 0 0 1-.8-3V9a4 4 0 0 0-8 0v1.8a6 6 0 0 1-.8 3L6 16z" />
        <path d="M10 18a2 2 0 0 0 4 0" />
      </svg>
    )
  }
  if (nome === 'destaques') {
    return (
      <svg {...props}>
        <path d="M12 3l2.2 5.2L20 9l-4 3.6L17.2 19 12 16.2 6.8 19 8 12.6 4 9l5.8-.8L12 3z" />
      </svg>
    )
  }
  if (nome === 'entradas') {
    return (
      <svg {...props}>
        <path d="M5 14c2-5 12-5 14 0" />
        <path d="M4 14h16v2a6 6 0 0 1-6 4h-4a6 6 0 0 1-6-4v-2z" />
      </svg>
    )
  }
  if (nome === 'pratos') {
    return (
      <svg {...props}>
        <circle cx="12" cy="12" r="7" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    )
  }
  if (nome === 'sobremesas') {
    return (
      <svg {...props}>
        <path d="M6 14h12l-1 5H7l-1-5z" />
        <path d="M8 14c0-4 8-4 8 0" />
      </svg>
    )
  }
  return (
    <svg {...props}>
      <path d="M8 4h6v6a4 4 0 0 1-8 0V8" />
      <path d="M14 6h2a3 3 0 0 1 0 6h-2" />
      <path d="M9 18h4" />
    </svg>
  )
}
