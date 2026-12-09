import { useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext.jsx'

function classeAba({ isActive }) {
  const base = 'inline-flex min-h-[44px] items-center rounded-full px-4 font-semibold'
  if (isActive) return `${base} bg-oliva text-papel`
  return `${base} text-tinta hover:bg-mesa`
}

export default function LayoutEquipe() {
  const { perfil, erroPerfil, sair } = useAuth()
  const navigate = useNavigate()
  const [saindo, setSaindo] = useState(false)

  async function aoSair() {
    setSaindo(true)
    try {
      await sair()
      navigate('/login', { replace: true })
    } catch {
      const aviso = 'A rede falhou ao sair. A sessão deste aparelho foi encerrada. Se ela voltar, tente de novo.'
      try {
        sessionStorage.setItem('cardapio.avisoSaida', aviso)
      } catch {
        // O login ainda abre; só fica sem o texto guardado.
      }
      setSaindo(false)
      navigate('/login', { replace: true, state: { aviso } })
    }
  }

  return (
    <div className="min-h-screen">
      <header className="border-b border-tinta/15 bg-papel">
        <div className="mx-auto flex w-full max-w-3xl flex-col gap-4 px-4 py-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="font-display text-2xl leading-tight">Cardápio Digital</p>
              <p className="mt-1">
                {perfil ? `${perfil.nome} · ${perfil.role}` : 'Perfil indisponível'}
              </p>
            </div>
            <button type="button" className="btn-acao shrink-0" onClick={aoSair} disabled={saindo}>
              {saindo ? 'Saindo…' : 'Sair'}
            </button>
          </div>
          {erroPerfil ? (
            <p className="text-terracota" role="alert">
              Não foi possível ler o perfil. Confira se database/schema.sql rodou no Supabase.
            </p>
          ) : null}
          <nav className="flex flex-wrap gap-2" aria-label="Equipe">
            <NavLink to="/equipe" end className={classeAba}>
              Pedidos
            </NavLink>
            <NavLink to="/equipe/chamados" className={classeAba}>
              Chamados
            </NavLink>
            {perfil?.role === 'admin' ? (
              <NavLink to="/admin/itens" className={classeAba}>
                Cardápio
              </NavLink>
            ) : null}
            {perfil?.role === 'admin' ? (
              <NavLink to="/admin/categorias" className={classeAba}>
                Categorias
              </NavLink>
            ) : null}
            {perfil?.role === 'admin' ? (
              <NavLink to="/admin/aparencia" className={classeAba}>
                Aparência
              </NavLink>
            ) : null}
          </nav>
        </div>
      </header>
      <Outlet />
    </div>
  )
}
