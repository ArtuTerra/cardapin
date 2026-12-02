import { Link, useLocation, useParams } from 'react-router-dom'
import { useMutation } from '@tanstack/react-query'
import { criarChamado } from '../services/chamados.js'

export default function MesaConfirmadaPage() {
  const { mesa } = useParams()
  // O id vem do state da navegação, sem nova leitura no banco.
  const pedidoId = useLocation().state?.pedidoId

  return (
    <main className="min-h-screen bg-[#e4d0b4] text-[#1c1410] antialiased selection:bg-[#3f4f3a] selection:text-[#f6eadb]">
      <div className="mx-auto flex min-h-screen max-w-lg flex-col px-4 py-8">
        <h1 className="text-[2rem] font-semibold leading-tight tracking-tight">Pedido enviado</h1>
        <p className="mt-4 text-lg leading-relaxed">
          A cozinha recebeu o pedido da mesa {mesa}.
        </p>
        {pedidoId ? (
          <p className="mt-3 text-base leading-relaxed break-all">
            Número do pedido: {pedidoId}
          </p>
        ) : null}
        <Link
          to={`/mesa/${mesa}`}
          className="mt-8 inline-flex min-h-11 items-center self-start text-base font-medium text-[#3f4f3a] underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1c1410]"
        >
          Voltar ao cardápio
        </Link>
        <div className="mt-4">
          <ChamarGarcom mesa={mesa} />
        </div>
      </div>
    </main>
  )
}

function ChamarGarcom({ mesa }) {
  // useMutation: o mesmo chamado da mesa, com o mesmo texto de volta.
  const chamado = useMutation({
    mutationFn: () => criarChamado(mesa),
  })

  return (
    <div>
      <button
        type="button"
        className="inline-flex min-h-11 cursor-pointer items-center justify-center rounded-xl border border-[#3f4f3a] px-4 text-base font-medium text-[#3f4f3a] hover:bg-[#3f4f3a] hover:text-[#f6eadb] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1c1410] disabled:cursor-not-allowed disabled:opacity-40"
        onClick={() => chamado.mutate()}
        disabled={chamado.isPending}
      >
        Chamar garçom
      </button>
      {chamado.isSuccess ? (
        <p role="status" className="mt-2 text-base leading-relaxed text-[#3f4f3a]">
          Garçom chamado nesta mesa.
        </p>
      ) : null}
      {chamado.isError ? (
        <p role="alert" className="mt-2 bg-[#f6eadb] px-3 py-2 text-base leading-relaxed text-[#9a3f2f]">
          {chamado.error?.message || 'Não foi possível chamar o garçom.'}
        </p>
      ) : null}
    </div>
  )
}
