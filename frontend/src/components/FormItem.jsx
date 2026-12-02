// props: valores, onChange, onSubmit, enviando e erro vêm da página
export default function FormItem({ valores, onChange, onSubmit, enviando, erro }) {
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
