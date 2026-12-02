export default function EstadoRemoto({ carregando, erro, vazio, onTentar, children }) {
  if (carregando) {
    return <p role="status">Carregando…</p>
  }

  if (erro) {
    const mensagem = typeof erro === 'string'
      ? erro
      : (erro.message || 'Não foi possível carregar.')
    return (
      <div role="alert">
        <p className="text-terracota">{mensagem}</p>
        <button type="button" className="btn-acao mt-4" onClick={() => onTentar?.()}>
          Tentar novamente
        </button>
      </div>
    )
  }

  if (typeof vazio === 'string' && vazio !== '') {
    return <p>{vazio}</p>
  }

  return children
}
