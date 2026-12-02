import { Link } from 'react-router-dom'

export default function NaoEncontrada() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col justify-center px-4 py-12">
      <h1 className="text-4xl text-balance">Página não encontrada</h1>
      <p className="mt-3 text-lg leading-snug">
        Esse endereço não faz parte do cardápio.
      </p>
      <Link to="/mesa/1" className="btn-acao mt-6 self-start">
        Ir para a mesa 1
      </Link>
      <Link
        to="/login"
        className="mt-2 inline-flex min-h-[44px] items-center font-semibold text-oliva underline decoration-oliva/40 underline-offset-4"
      >
        Entrar como equipe
      </Link>
    </main>
  )
}
