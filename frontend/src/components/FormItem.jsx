// props: valores, categorias, foto e o envio vêm da página
export default function FormItem({
  valores,
  categorias,
  categoriasCarregando,
  categoriasErro,
  onRecarregarCategorias,
  previewUrl,
  nomeArquivo,
  onArquivo,
  onRemoverFoto,
  enviando,
  erro,
  onChange,
  onSubmit,
}) {
  function aoMudarCampo(evento) {
    const campo = evento.target
    const valor = campo.type === 'checkbox' ? campo.checked : campo.value
    onChange({ ...valores, [campo.name]: valor })
  }

  function aoEnviar(evento) {
    evento.preventDefault()
    onSubmit()
  }

  const campo =
    'min-h-11 w-full rounded-xl border border-[#cbb89a] bg-[#f6eadb] px-3 text-[#1c1410] caret-[#3f4f3a] placeholder:text-[#5c463c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1c1410]'

  return (
    <form onSubmit={aoEnviar} noValidate className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <label htmlFor="item-nome" className="font-medium">
          Nome
        </label>
        <input
          id="item-nome"
          name="nome"
          type="text"
          required
          autoComplete="off"
          value={valores.nome ?? ''}
          onChange={aoMudarCampo}
          aria-invalid={erro ? true : undefined}
          aria-describedby={erro ? 'item-erro' : undefined}
          className={campo}
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="item-descricao" className="font-medium">
          Descrição
        </label>
        <textarea
          id="item-descricao"
          name="descricao"
          rows={3}
          value={valores.descricao ?? ''}
          onChange={aoMudarCampo}
          className={`${campo} py-3`}
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="item-preco" className="font-medium">
          Preço
        </label>
        <input
          id="item-preco"
          name="preco"
          type="number"
          min="0"
          step="0.01"
          inputMode="decimal"
          value={valores.preco ?? ''}
          onChange={aoMudarCampo}
          aria-invalid={erro ? true : undefined}
          aria-describedby={erro ? 'item-erro' : undefined}
          className={`${campo} tabular-nums`}
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="item-categoria" className="font-medium">
          Categoria
        </label>
        {categoriasCarregando ? <p role="status">Carregando categorias…</p> : null}
        {categoriasErro ? (
          <div role="alert" className="flex flex-col items-start gap-2">
            <p className="text-[#7a2e22]">Não foi possível carregar as categorias.</p>
            <button type="button" className="btn-acao" onClick={onRecarregarCategorias}>
              Tentar novamente
            </button>
          </div>
        ) : null}
        {!categoriasCarregando && !categoriasErro ? (
          <select
            id="item-categoria"
            name="categoria_id"
            value={valores.categoria_id ?? ''}
            onChange={aoMudarCampo}
            className={campo}
          >
            <option value="">Sem categoria</option>
            {(categorias ?? []).map((categoria) => (
              <option key={categoria.id} value={categoria.id}>
                {categoria.nome}{categoria.ativo === false ? ' (inativa)' : ''}
              </option>
            ))}
          </select>
        ) : null}
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="item-foto" className="font-medium">
          Foto
        </label>
        <div className="relative h-36 w-48 overflow-hidden rounded-xl bg-[#3f4f3a]">
          {previewUrl ? (
            <img src={previewUrl} alt="" className="h-full w-full object-cover" />
          ) : (
            <span className="flex h-full items-center justify-center px-3 text-center text-base font-semibold text-[#f6eadb]">
              Sem foto
            </span>
          )}
        </div>
        <input
          id="item-foto"
          name="foto"
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={(evento) => {
            const arquivo = evento.target.files?.[0] ?? null
            evento.target.value = ''
            onArquivo(arquivo)
          }}
          className="sr-only"
        />
        <div className="flex flex-wrap items-center gap-3">
          <label htmlFor="item-foto" className="btn-acao cursor-pointer">
            Escolher foto
          </label>
          <p>{nomeArquivo || 'Nenhuma foto escolhida'}</p>
        </div>
        <p className="text-[#4e3d32]">JPG, PNG ou WebP, até 5 MB.</p>
        {previewUrl ? (
          <button type="button" className="btn-secundario w-fit" onClick={onRemoverFoto}>
            Remover foto
          </button>
        ) : null}
      </div>

      <label htmlFor="item-novo" className="flex min-h-11 items-center gap-3 font-medium">
        <input
          id="item-novo"
          name="novo"
          type="checkbox"
          checked={valores.novo === true}
          onChange={aoMudarCampo}
          className="size-5 accent-[#3f4f3a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1c1410]"
        />
        Novidade
      </label>

      <label htmlFor="item-ativo" className="flex min-h-11 items-center gap-3 font-medium">
        <input
          id="item-ativo"
          name="ativo"
          type="checkbox"
          checked={valores.ativo !== false}
          onChange={aoMudarCampo}
          className="size-5 accent-[#3f4f3a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1c1410]"
        />
        Ativo
      </label>

      {erro ? (
        <p id="item-erro" role="alert" className="text-[#7a2e22]">
          {erro}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={enviando}
        className="inline-flex min-h-11 w-full items-center justify-center rounded-xl bg-[#3f4f3a] px-4 font-medium text-[#f6eadb] transition-colors duration-200 hover:bg-[#344230] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1c1410] disabled:cursor-not-allowed disabled:opacity-60 sm:w-fit"
      >
        {enviando ? 'Salvando…' : 'Salvar'}
      </button>
    </form>
  )
}
