// Componente raiz. Na próxima etapa ele só escolhe a rota (React Router + Outlet).
export default function App() {
  return (
    <main className="min-h-screen bg-amber-50 text-stone-900">
      <div className="mx-auto max-w-lg px-6 py-16">
        <p className="text-sm font-medium tracking-wide text-stone-600 uppercase">
          Front-end · scaffold
        </p>
        <h1 className="mt-2 text-3xl font-semibold">Cardápio Digital</h1>
        <p className="mt-4 text-lg leading-relaxed">
          A base do app está pronta: Vite, React e Tailwind. Login, rotas e
          layout entram na próxima etapa.
        </p>
      </div>
    </main>
  )
}
