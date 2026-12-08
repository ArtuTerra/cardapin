// Conjunto curto de ícones, no mesmo traço. O admin escolhe o id; a mesa desenha.
// oxlint-disable-next-line react/only-export-components
export const ICONES_CATEGORIA = [
  { id: 'prato', rotulo: 'Prato' },
  { id: 'entrada', rotulo: 'Entrada' },
  { id: 'bebida', rotulo: 'Bebida' },
  { id: 'sobremesa', rotulo: 'Sobremesa' },
  { id: 'estrela', rotulo: 'Destaque' },
  { id: 'carne', rotulo: 'Carne' },
  { id: 'peixe', rotulo: 'Peixe' },
  { id: 'folha', rotulo: 'Folha' },
  { id: 'pizza', rotulo: 'Pizza' },
  { id: 'cafe', rotulo: 'Café' },
]

// oxlint-disable-next-line react/only-export-components
export function iconeDaCategoria(id) {
  return ICONES_CATEGORIA.some((item) => item.id === id) ? id : 'prato'
}

export function IconeCategoria({ id }) {
  const nome = iconeDaCategoria(id)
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
  if (nome === 'entrada') {
    return (
      <svg {...props}>
        <path d="M5 14c2-5 12-5 14 0" />
        <path d="M4 14h16v2a6 6 0 0 1-6 4h-4a6 6 0 0 1-6-4z" />
      </svg>
    )
  }
  if (nome === 'bebida') {
    return (
      <svg {...props}>
        <path d="M8 3h8l-1 7H9L8 3z" />
        <path d="M9 10c0 4 6 4 6 0" />
        <path d="M12 14v5" />
        <path d="M8 19h8" />
      </svg>
    )
  }
  if (nome === 'sobremesa') {
    return (
      <svg {...props}>
        <path d="M4 14h16v2a6 6 0 0 1-6 4h-4a6 6 0 0 1-6-4z" />
        <path d="M8 14V9a4 4 0 0 1 8 0v5" />
      </svg>
    )
  }
  if (nome === 'estrela') {
    return (
      <svg {...props}>
        <path d="M12 3l2.2 5.2L20 9l-4 3.6L17.2 19 12 16.2 6.8 19 8 12.6 4 9l5.8-.8z" />
      </svg>
    )
  }
  if (nome === 'carne') {
    return (
      <svg {...props}>
        <path d="M6 14c0-5 4-8 8-8 3 0 5 2 5 5 0 4-3 8-8 8-3 0-5-2-5-5z" />
        <path d="M15 8l2-2" />
      </svg>
    )
  }
  if (nome === 'peixe') {
    return (
      <svg {...props}>
        <path d="M4 12c4-5 10-5 14-2 0 0 2 2 2 2s-2 2-2 2c-4 3-10 3-14-2z" />
        <path d="M16 12h.01" />
      </svg>
    )
  }
  if (nome === 'folha') {
    return (
      <svg {...props}>
        <path d="M5 19C5 10 12 4 20 4 20 14 12 20 5 19z" />
        <path d="M8 16c2-2 5-5 8-8" />
      </svg>
    )
  }
  if (nome === 'pizza') {
    return (
      <svg {...props}>
        <path d="M12 3l8 16H4z" />
        <path d="M12 10v.01M9 14v.01M14 15v.01" />
      </svg>
    )
  }
  if (nome === 'cafe') {
    return (
      <svg {...props}>
        <path d="M6 8h9v6a4 4 0 0 1-4 4H9a4 4 0 0 1-3-4z" />
        <path d="M15 9h2a2 2 0 0 1 0 4h-2" />
        <path d="M7 20h8" />
      </svg>
    )
  }
  return (
    <svg {...props}>
      <circle cx="12" cy="12" r="7" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  )
}
