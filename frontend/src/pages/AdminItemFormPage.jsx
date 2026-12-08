import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import FormItem from '../components/FormItem.jsx'
import { listarCategorias } from '../services/categorias.js'
import { apagarFoto, enviarFoto, validarFoto } from '../services/fotos.js'
import { atualizarItem, buscarItem, criarItem } from '../services/itens.js'

const valoresVazios = {
  nome: '',
  descricao: '',
  preco: '',
  ativo: true,
  categoria_id: '',
  foto_url: '',
  novo: false,
}

export default function AdminItemFormPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const editando = Boolean(id)

  // state: campos controlados; o mesmo objeto serve para criar e editar
  const [valores, setValores] = useState(valoresVazios)
  const [arquivo, setArquivo] = useState(null)
  const [previewLocal, setPreviewLocal] = useState('')
  const [removerFoto, setRemoverFoto] = useState(false)
  // state: erro de validação ou da gravação — o formulário permanece preenchido
  const [erro, setErro] = useState('')
  const [enviandoFoto, setEnviandoFoto] = useState(false)

  // useQuery: habilitada só na edição (/admin/itens/:id). /novo não tem id
  const itemQuery = useQuery({
    queryKey: ['itens-admin', id],
    queryFn: () => buscarItem(id),
    enabled: editando,
  })

  const categoriasQuery = useQuery({
    queryKey: ['categorias-admin'],
    queryFn: listarCategorias,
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
      categoria_id: dadosItem.categoria_id ?? '',
      foto_url: dadosItem.foto_url ?? '',
      novo: dadosItem.novo === true,
    })
    setArquivo(null)
    setPreviewLocal('')
    setRemoverFoto(false)
  }

  // useMutation: INSERT ou UPDATE; em erro o form continua na tela
  const salvar = useMutation({
    mutationFn: (campos) => (editando ? atualizarItem(id, campos) : criarItem(campos)),
    onSuccess: (_dados, campos) => {
      const anterior = valores.foto_url || ''
      if (anterior && anterior !== (campos.foto_url || '')) {
        apagarFoto(anterior).catch(() => {})
      }
      queryClient.invalidateQueries({ queryKey: ['itens-admin'] })
      queryClient.invalidateQueries({ queryKey: ['cardapio'] })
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

  function aoArquivo(proximo) {
    if (!proximo) return
    const aviso = validarFoto(proximo)
    if (aviso) {
      setErro(aviso)
      return
    }
    setErro('')
    setRemoverFoto(false)
    setPreviewLocal((atual) => {
      if (atual.startsWith('blob:')) URL.revokeObjectURL(atual)
      return URL.createObjectURL(proximo)
    })
    setArquivo(proximo)
  }

  function aoRemoverFoto() {
    setArquivo(null)
    setPreviewLocal((atual) => {
      if (atual.startsWith('blob:')) URL.revokeObjectURL(atual)
      return ''
    })
    setRemoverFoto(true)
  }

  async function aoEnviar() {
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

    const avisoFoto = validarFoto(arquivo)
    if (avisoFoto) {
      setErro(avisoFoto)
      return
    }

    setErro('')
    const fotoAnterior = valores.foto_url || ''
    let fotoUrl = removerFoto ? '' : fotoAnterior
    setEnviandoFoto(true)
    try {
      if (arquivo) fotoUrl = await enviarFoto(arquivo)
    } catch {
      setErro('Não foi possível enviar a foto. O item não foi salvo.')
      return
    } finally {
      setEnviandoFoto(false)
    }

    salvar.mutate({
      nome,
      descricao: valores.descricao.trim() === '' ? null : valores.descricao.trim(),
      preco,
      ativo: Boolean(valores.ativo),
      categoria_id: valores.categoria_id || null,
      foto_url: fotoUrl || null,
      novo: Boolean(valores.novo),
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
              categorias={(categoriasQuery.data ?? []).filter((categoria) => (
                categoria.ativo !== false || categoria.id === valores.categoria_id
              ))}
              categoriasCarregando={categoriasQuery.isPending}
              categoriasErro={categoriasQuery.isError}
              onRecarregarCategorias={() => categoriasQuery.refetch()}
              previewUrl={previewLocal || (removerFoto ? '' : valores.foto_url)}
              nomeArquivo={arquivo?.name ?? ''}
              onArquivo={aoArquivo}
              onRemoverFoto={aoRemoverFoto}
              onChange={aoMudar}
              onSubmit={aoEnviar}
              enviando={salvar.isPending || enviandoFoto}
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
