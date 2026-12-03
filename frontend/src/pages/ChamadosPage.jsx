import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import CartaoChamado from '../components/CartaoChamado.jsx'
import { atenderChamado, listarChamadosPendentes, textoEspera } from '../services/fila.js'

const botao =
  'inline-flex min-h-[44px] w-full items-center justify-center rounded-xl bg-[#3f4f3a] px-4 text-base font-semibold text-[#f6eadb] hover:bg-[#35422f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1c1410]'

export default function ChamadosPage() {
  const queryClient = useQueryClient()

  // useQuery lê os chamados. refetchInterval busca de novo a cada 8 segundos.
  const fila = useQuery({
    queryKey: ['chamados-pendentes'],
    queryFn: listarChamadosPendentes,
    refetchInterval: 8000,
  })

  // useMutation marca o chamado como atendido e atualiza a lista.
  const atender = useMutation({
    mutationFn: atenderChamado,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['chamados-pendentes'] })
    },
  })

  const chamados = Array.isArray(fila.data) ? fila.data : []
  const temDados = Array.isArray(fila.data)
  const carregando = !temDados && (fila.status === 'pending' || fila.status === 'loading')

  return (
    <main className="min-h-screen bg-[#e4d0b4] text-[#1c1410] antialiased selection:bg-[#3f4f3a] selection:text-[#f6eadb]">
      <div className="mx-auto flex w-full max-w-md flex-col gap-4 px-4 py-5">
        <h1 className="font-display text-3xl leading-none tracking-[-0.03em]">Chamados</h1>

        {carregando ? (
          <p className="text-lg" aria-live="polite">
            Carregando chamados…
          </p>
        ) : null}

        {fila.isError ? (
          <div role="alert" className="flex flex-col gap-3 rounded-2xl bg-[#f6eadb] p-4">
            <p className="text-lg leading-snug">
              {fila.error?.message || 'Não foi possível carregar os chamados.'}
            </p>
            <button type="button" className={botao} onClick={() => fila.refetch()}>
              Tentar novamente
            </button>
          </div>
        ) : null}

        {atender.isError ? (
          <p
            role="alert"
            className="rounded-2xl bg-[#f6eadb] px-4 py-3 text-lg leading-snug text-[#9a3f2f]"
          >
            {atender.error?.message || 'Não foi possível atender o chamado.'}
          </p>
        ) : null}

        {!carregando && !fila.isError && chamados.length === 0 ? (
          <p className="text-lg">Nenhum chamado pendente.</p>
        ) : null}

        {temDados
          ? chamados.map((chamado) => (
              <CartaoChamado
                key={chamado.id}
                chamado={chamado}
                espera={textoEspera(chamado.created_at)}
                onAtender={() => atender.mutateAsync(chamado.id)}
              />
            ))
          : null}
      </div>
    </main>
  )
}
