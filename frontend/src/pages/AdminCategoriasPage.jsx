import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { ICONES_CATEGORIA, IconeCategoria } from '../components/iconesCategoria.jsx'
import { atualizarCategoria, criarCategoria, listarCategorias } from '../services/categorias.js'

export default function AdminCategoriasPage() {
  const queryClient = useQueryClient()
  const [nome, setNome] = useState('')
  const [descricao, setDescricao] = useState('')
  const [icone, setIcone] = useState('prato')
  const [aviso, setAviso] = useState('')
  const [mensagem, setMensagem] = useState(null)
  const [reordenando, setReordenando] = useState(false)

  const categoriasQuery = useQuery({
    queryKey: ['categorias-admin'],
    queryFn: listarCategorias,
  })

  function atualizarLista() {
    return queryClient.invalidateQueries({ queryKey: ['categorias-admin'] })
  }

  const criar = useMutation({
    mutationFn: criarCategoria,
    onSuccess: () => {
      setNome('')
      setDescricao('')
      setIcone('prato')
      setAviso('')
      atualizarLista()
      setMensagem({ ok: true, texto: 'Categoria criada.' })
    },
    onError: () => setMensagem({ ok: false, texto: 'Não foi possível criar a categoria.' }),
  })

  const salvar = useMutation({
    mutationFn: ({ id, campos }) => atualizarCategoria(id, campos),
    onSuccess: () => {
      atualizarLista()
      setMensagem({ ok: true, texto: 'Categoria atualizada.' })
    },
    onError: () => setMensagem({ ok: false, texto: 'Não foi possível atualizar a categoria.' }),
  })

  const lista = categoriasQuery.data ?? []
  const ocupado = criar.isPending || salvar.isPending || reordenando

  function aoCriar(event) {
    event.preventDefault()
    const limpo = nome.trim()
    if (!limpo) {
      setAviso('Informe o nome da categoria.')
      return
    }
    setAviso('')
    setMensagem(null)
    criar.mutate({ nome: limpo, descricao: descricao.trim(), icone })
  }

  function mover(indice, sentido) {
    const vizinho = indice + sentido
    if (vizinho < 0 || vizinho >= lista.length) return
    const copia = [...lista]
    const [item] = copia.splice(indice, 1)
    copia.splice(vizinho, 0, item)
    setMensagem(null)
    setReordenando(true)
    Promise.all(copia.map((categoria, posicao) => atualizarCategoria(categoria.id, { ordem: posicao })))
      .then(() => {
        atualizarLista()
        setMensagem({ ok: true, texto: 'Ordem atualizada.' })
      })
      .catch(() => {
        setMensagem({ ok: false, texto: 'Não foi possível reordenar.' })
      })
      .finally(() => setReordenando(false))
  }

  return (
    <main className="min-h-screen bg-[#e4d0b4] text-[#1c1410] selection:bg-[#3f4f3a] selection:text-[#f6eadb]">
      <div className="mx-auto flex w-full max-w-xl flex-col gap-6 px-4 py-10">
        <header className="flex flex-col gap-3">
          <h1 className="font-display text-3xl font-semibold leading-tight">Categorias</h1>
          <Link to="/admin/itens" className="w-fit underline decoration-[#cbb89a] underline-offset-4">
            Voltar ao cardápio
          </Link>
        </header>

        <form onSubmit={aoCriar} className="flex flex-col gap-3 rounded-2xl bg-[#f6eadb] p-4">
          <div className="flex flex-col gap-2">
            <label htmlFor="nova-categoria" className="font-medium">Nova categoria</label>
            <input
              id="nova-categoria"
              value={nome}
              onChange={(event) => setNome(event.target.value)}
              className="min-h-11 rounded-xl border border-[#cbb89a] bg-[#f6eadb] px-3"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="nova-descricao" className="font-medium">Descrição na mesa</label>
            <textarea
              id="nova-descricao"
              rows={2}
              value={descricao}
              onChange={(event) => setDescricao(event.target.value)}
              placeholder="Opcional. Aparece sob o título do grupo."
              className="rounded-xl border border-[#cbb89a] bg-[#f6eadb] px-3 py-2 placeholder:text-[#5c463c]"
            />
          </div>
          <SeletorIcone id="nova-icone" valor={icone} onChange={setIcone} />
          <button type="submit" className="btn-acao w-fit" disabled={ocupado}>
            {criar.isPending ? 'Criando…' : 'Criar'}
          </button>
        </form>
        {aviso ? <p role="alert" className="text-[#7a2e22]">{aviso}</p> : null}

        {mensagem ? (
          <p role={mensagem.ok ? 'status' : 'alert'} className={mensagem.ok ? '' : 'text-[#7a2e22]'}>
            {mensagem.texto}
          </p>
        ) : null}

        {categoriasQuery.isPending ? <p role="status">Carregando categorias…</p> : null}

        {categoriasQuery.isError ? (
          <div role="alert" className="flex flex-col items-start gap-3 rounded-xl bg-[#f6eadb] p-4">
            <p className="text-[#7a2e22]">Não foi possível carregar as categorias.</p>
            <button type="button" className="btn-acao" onClick={() => categoriasQuery.refetch()}>
              Tentar novamente
            </button>
          </div>
        ) : null}

        {!categoriasQuery.isPending && !categoriasQuery.isError && lista.length === 0 ? (
          <p className="rounded-xl bg-[#f6eadb] px-4 py-5">Nenhuma categoria. Crie a primeira para organizar o cardápio.</p>
        ) : null}

        {lista.length > 0 ? (
          <ul className="flex flex-col gap-3">
            {lista.map((categoria, indice) => (
              <CategoriaLinha
                key={`${categoria.id}-${categoria.icone ?? ''}-${categoria.descricao ?? ''}-${categoria.ativo}`}
                categoria={categoria}
                primeira={indice === 0}
                ultima={indice === lista.length - 1}
                ocupado={ocupado}
                onSalvar={(campos) => {
                  setMensagem(null)
                  salvar.mutate({ id: categoria.id, campos })
                }}
                onMover={(sentido) => mover(indice, sentido)}
              />
            ))}
          </ul>
        ) : null}
      </div>
    </main>
  )
}

function CategoriaLinha({ categoria, primeira, ultima, ocupado, onSalvar, onMover }) {
  const [nome, setNome] = useState(categoria.nome)
  const [descricao, setDescricao] = useState(categoria.descricao ?? '')
  const [icone, setIcone] = useState(categoria.icone || 'prato')

  return (
    <li className="flex flex-col gap-3 rounded-2xl bg-[#f6eadb] p-4">
      <label className="font-medium" htmlFor={`categoria-${categoria.id}`}>Nome</label>
      <input
        id={`categoria-${categoria.id}`}
        value={nome}
        onChange={(event) => setNome(event.target.value)}
        className="min-h-11 rounded-xl border border-[#cbb89a] bg-[#f6eadb] px-3"
      />
      <label className="font-medium" htmlFor={`descricao-${categoria.id}`}>Descrição na mesa</label>
      <textarea
        id={`descricao-${categoria.id}`}
        rows={2}
        value={descricao}
        onChange={(event) => setDescricao(event.target.value)}
        className="rounded-xl border border-[#cbb89a] bg-[#f6eadb] px-3 py-2"
      />
      <SeletorIcone id={`icone-${categoria.id}`} valor={icone} onChange={setIcone} />
      <p className={categoria.ativo ? 'text-[#3f4f3a]' : 'text-[#7a2e22]'}>
        {categoria.ativo ? 'Ativa no cardápio' : 'Inativa — a mesa não vê'}
      </p>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          className="btn-acao"
          disabled={ocupado || nome.trim() === ''}
          onClick={() => onSalvar({
            nome: nome.trim(),
            descricao: descricao.trim() || null,
            icone,
          })}
        >
          Salvar
        </button>
        <button type="button" className="btn-secundario" disabled={ocupado || primeira} onClick={() => onMover(-1)}>
          Subir
        </button>
        <button type="button" className="btn-secundario" disabled={ocupado || ultima} onClick={() => onMover(1)}>
          Descer
        </button>
        <button
          type="button"
          className="btn-secundario"
          disabled={ocupado}
          onClick={() => onSalvar({ ativo: !categoria.ativo })}
        >
          {categoria.ativo ? 'Desativar' : 'Reativar'}
        </button>
      </div>
    </li>
  )
}

function SeletorIcone({ id, valor, onChange }) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="flex items-center gap-2 font-medium">
        <IconeCategoria id={valor} />
        Ícone
      </label>
      <select
        id={id}
        value={valor}
        onChange={(event) => onChange(event.target.value)}
        className="min-h-11 rounded-xl border border-[#cbb89a] bg-[#f6eadb] px-3"
      >
        {ICONES_CATEGORIA.map((item) => (
          <option key={item.id} value={item.id}>{item.rotulo}</option>
        ))}
      </select>
    </div>
  )
}
