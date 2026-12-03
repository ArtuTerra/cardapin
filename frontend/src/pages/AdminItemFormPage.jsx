import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import FormItem from '../components/FormItem.jsx'
import { atualizarItem, buscarItem, criarItem } from '../services/itens.js'

const valoresVazios = {
  nome: '',
  descricao: '',
  preco: '',
  ativo: true,
}

export default function AdminItemFormPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const editando = Boolean(id)

  // state: campos controlados; o mesmo objeto serve para criar e editar
  const [valores, setValores] = useState(valoresVazios)
  // state: erro de validação ou da gravação — o formulário permanece preenchido
  const [erro, setErro] = useState('')

  // useQuery: habilitada só na edição (/admin/itens/:id). /novo não tem id
  const itemQuery = useQuery({
    queryKey: ['itens-admin', id],
    queryFn: () => buscarItem(id),
    enabled: editando,
  })

  // O item da edição chega depois. Ajustar o state no render preenche o
  // formulário quando itemQuery.data muda, sem um efeito extra.
  const dadosItem = itemQuery.data
  const [dadosAplicados, setDadosAplicados] = useState(null)
  if (dadosItem && dadosItem !== dadosAplicados) {
    setDadosAplicados(dadosItem)
    setValores({
      nome: dadosItem.nome ?? '',
      descricao: dadosItem.descricao ?? '',
      preco: dadosItem.preco ?? '',
      ativo: dadosItem.ativo !== false,
    })
  }

  // useMutation: INSERT ou UPDATE; em erro o form continua na tela
  const salvar = useMutation({
    mutationFn: (campos) => (editando ? atualizarItem(id, campos) : criarItem(campos)),
    onSuccess: () => {
      // invalidateQueries: a lista admin relê os itens depois de salvar
      queryClient.invalidateQueries({ queryKey: ['itens-admin'] })
      navigate('/admin/itens')
    },
    onError: () => {
      setErro('Não foi possível salvar o item.')
    },
  })

  function aoMudar(novosValores) {
    setValores(novosValores)
    if (erro) setErro('')
  }

  function aoEnviar() {
    const nome = valores.nome.trim()
    const textoPreco = String(valores.preco).trim().replace(',', '.')
    const preco = Number(textoPreco)

    if (nome === '') {
      setErro('Informe o nome do item.')
      return
    }

    if (textoPreco === '' || Number.isNaN(preco) || preco < 0) {
      setErro('Informe um preço maior ou igual a zero.')
      return
    }

    setErro('')
    salvar.mutate({
      nome,
      descricao: valores.descricao.trim() === '' ? null : valores.descricao.trim(),
      preco,
      ativo: Boolean(valores.ativo),
    })
  }

  const titulo = editando ? 'Editar item' : 'Novo item'
  const carregando = editando && itemQuery.isPending
  const naoEncontrado =
    editando && !itemQuery.isPending && (itemQuery.isError || itemQuery.data == null)

  return (
    <main className="min-h-screen bg-[#e4d0b4] text-[#1c1410] selection:bg-[#3f4f3a] selection:text-[#f6eadb]">
      <div className="mx-auto flex w-full max-w-xl flex-col gap-6 px-4 py-10">
        <h1 className="font-display text-3xl font-semibold leading-tight">{titulo}</h1>

        {carregando ? (
          <p role="status">Carregando item…</p>
        ) : null}

        {naoEncontrado ? (
          <div className="flex flex-col items-start gap-4">
            <p role="alert">Item não encontrado.</p>
            <Link
              to="/admin/itens"
              className="inline-flex min-h-11 items-center justify-center rounded-xl bg-[#3f4f3a] px-4 font-medium text-[#f6eadb] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1c1410]"
            >
              Voltar à lista
            </Link>
          </div>
        ) : null}

        {!carregando && !naoEncontrado ? (
          <div className="rounded-2xl bg-[#f6eadb] px-4 py-5 shadow-[0_10px_24px_-16px_rgba(28,20,16,0.55)]">
            <FormItem
              valores={valores}
              onChange={aoMudar}
              onSubmit={aoEnviar}
              enviando={salvar.isPending}
              erro={erro}
            />
            <Link
              to="/admin/itens"
              className="mt-4 inline-flex min-h-11 items-center text-[#1c1410] underline decoration-[#cbb89a] underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1c1410]"
            >
              Voltar à lista
            </Link>
          </div>
        ) : null}
      </div>
    </main>
  )
}
