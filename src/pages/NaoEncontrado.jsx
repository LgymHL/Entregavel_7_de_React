import Button from '../components/Button.jsx'

function NaoEncontrado() {
  return (
    <div className="py-24 text-center">
      <p className="font-mono text-sm text-zinc-500">404</p>
      <h1 className="mt-2 text-2xl font-semibold tracking-tight">Página não encontrada</h1>
      <p className="mt-2 text-sm text-zinc-500">Esse episódio não está no ar.</p>
      <Button to="/" variant="secondary" className="mt-8">Voltar ao início</Button>
    </div>
  )
}

export default NaoEncontrado
