import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { atualizarItem, excluirItem, listarItens } from '../services/itens.js'

const formatoReal = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
})

function formatarPreco(preco) {
  const numero = Number(preco)
  if (Number.isNaN(numero)) return ''
  return formatoReal.format(numero)
}

export default function AdminItensPage() {
  const queryClient = useQueryClient()
  // state: mensagem curta depois de desativar, reativar ou excluir
  const [mensagem, setMensagem] = useState(null)

  // useQuery: lê todos os itens (ativos e inativos) e guarda em ['itens-admin']
  const itensQuery = useQuery({
    queryKey: ['itens-admin'],
    queryFn: listarItens,
  })

  function listaAtualizada() {
    // invalidateQueries: a chave ['itens-admin'] fica velha e o useQuery busca de novo
    return queryClient.invalidateQueries({ queryKey: ['itens-admin'] })
  }

  // useMutation: muda só o campo ativo
  const alternarAtivo = useMutation({
    mutationFn: ({ id, ativo }) => atualizarItem(id, { ativo }),
    onSuccess: (_dados, variaveis) => {
      listaAtualizada()
      setMensagem({
        ok: true,
        texto: variaveis.ativo ? 'Item reativado.' : 'Item desativado.',
      })
    },
    onError: () => {
      setMensagem({ ok: false, texto: 'Não foi possível atualizar o item.' })
    },
  })

  // useMutation: apaga o item depois do confirm
  const excluir = useMutation({
    mutationFn: excluirItem,
    onSuccess: () => {
      listaAtualizada()
      setMensagem({ ok: true, texto: 'Item excluído.' })
    },
    onError: () => {
      setMensagem({ ok: false, texto: 'Não foi possível excluir o item.' })
    },
  })

  const ocupado = alternarAtivo.isPending || excluir.isPending
  const itens = itensQuery.data

  function aoAlternar(item) {
    setMensagem(null)
    alternarAtivo.mutate({ id: item.id, ativo: !item.ativo })
  }

  function aoExcluir(item) {
    const confirmou = window.confirm(`Excluir "${item.nome}" do cardápio?`)
    if (!confirmou) return
    setMensagem(null)
    excluir.mutate(item.id)
  }

  return (
    <main className="min-h-screen bg-[#e4d0b4] text-[#1c1410] selection:bg-[#3f4f3a] selection:text-[#f6eadb]">
      <div className="mx-auto flex w-full max-w-xl flex-col gap-6 px-4 py-10">
        <header className="flex flex-col gap-4">
          <h1 className="font-display text-3xl font-semibold leading-tight">Cardápio</h1>
          <Link
            to="/admin/itens/novo"
            className="inline-flex min-h-11 w-full items-center justify-center rounded-xl bg-[#3f4f3a] px-4 font-medium text-[#f6eadb] transition-colors duration-200 hover:bg-[#344230] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1c1410] sm:w-fit"
          >
            Novo item
          </Link>
        </header>

        {mensagem ? (
          <p
            role={mensagem.ok ? 'status' : 'alert'}
            className={
              mensagem.ok
                ? 'rounded-xl bg-[#f6eadb] px-4 py-3 text-[#243328]'
                : 'rounded-xl bg-[#f6eadb] px-4 py-3 text-[#7a2e22]'
            }
          >
            {mensagem.texto}
          </p>
        ) : null}

        {itensQuery.isPending ? (
          <p className="rounded-xl bg-[#f6eadb] px-4 py-5" role="status">
            Carregando itens…
          </p>
        ) : null}

        {itensQuery.isError ? (
          <div className="flex flex-col items-start gap-4 rounded-xl bg-[#f6eadb] px-4 py-5" role="alert">
            <p className="text-[#7a2e22]">Não foi possível carregar os itens.</p>
            <button
              type="button"
              onClick={() => itensQuery.refetch()}
              disabled={itensQuery.isFetching}
              className="inline-flex min-h-11 items-center justify-center rounded-xl bg-[#3f4f3a] px-4 font-medium text-[#f6eadb] transition-colors duration-200 hover:bg-[#344230] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1c1410] disabled:cursor-not-allowed disabled:opacity-60"
            >
              Tentar novamente
            </button>
          </div>
        ) : null}

        {!itensQuery.isPending && !itensQuery.isError && itens?.length === 0 ? (
          <p className="rounded-xl bg-[#f6eadb] px-4 py-5">Nenhum item no cardápio.</p>
        ) : null}

        {itens && itens.length > 0 ? (
          <ul className="flex flex-col overflow-hidden rounded-2xl bg-[#f6eadb] shadow-[0_10px_24px_-16px_rgba(28,20,16,0.55)]">
            {itens.map((item) => (
              <li
                key={item.id}
                className="flex flex-col gap-3 border-b border-[#e4d0b4] px-4 py-4 last:border-b-0"
              >
                <div className="flex items-baseline justify-between gap-3">
                  <h2 className="text-lg font-semibold leading-snug">{item.nome}</h2>
                  <p className="shrink-0 text-lg font-semibold tabular-nums">{formatarPreco(item.preco)}</p>
                </div>
                <p className="text-[#4e3d32]">{item.descricao?.trim() ? item.descricao : 'Sem descrição'}</p>
                <p>
                  <span
                    className={
                      item.ativo
                        ? 'inline-flex items-center rounded-full border border-[#3f4f3a] px-3 py-1 text-sm font-medium text-[#3f4f3a]'
                        : 'inline-flex items-center rounded-full border border-[#7a2e22] px-3 py-1 text-sm font-medium text-[#7a2e22]'
                    }
                  >
                    {item.ativo ? 'Ativo' : 'Inativo'}
                  </span>
                </p>
                <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
                  <Link
                    to={`/admin/itens/${item.id}`}
                    className="inline-flex min-h-11 items-center justify-center rounded-xl border border-[#cbb89a] bg-[#f6eadb] px-4 font-medium text-[#1c1410] transition-colors duration-200 hover:bg-[#efe0cc] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1c1410]"
                  >
                    Editar
                  </Link>
                  <button
                    type="button"
                    onClick={() => aoAlternar(item)}
                    disabled={ocupado}
                    className="inline-flex min-h-11 items-center justify-center rounded-xl border border-[#cbb89a] bg-[#f6eadb] px-4 font-medium text-[#1c1410] transition-colors duration-200 hover:bg-[#efe0cc] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1c1410] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {item.ativo ? 'Desativar' : 'Reativar'}
                  </button>
                  <button
                    type="button"
                    onClick={() => aoExcluir(item)}
                    disabled={ocupado}
                    className="inline-flex min-h-11 items-center justify-center rounded-xl border border-[#7a2e22] bg-[#f6eadb] px-4 font-medium text-[#7a2e22] transition-colors duration-200 hover:bg-[#f3ddd4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1c1410] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    Excluir
                  </button>
                </div>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </main>
  )
}
