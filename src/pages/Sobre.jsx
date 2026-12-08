import Card from '../components/Card.jsx'

const tecnologias = [
  { nome: 'React 19', descricao: 'Componentes funcionais e hooks' },
  { nome: 'Vite', descricao: 'Build e servidor de desenvolvimento' },
  { nome: 'Tailwind CSS', descricao: 'Estilização utilitária e tema escuro' },
  { nome: 'React Router', descricao: 'Navegação SPA com rotas dinâmicas' },
  { nome: 'Context API', descricao: 'Tema claro/escuro global' },
  { nome: 'API TVMaze', descricao: 'Dados públicos de séries de TV' },
]

function Sobre() {
  return (
    <div className="space-y-10">
      <div className="max-w-2xl">
        <h1 className="text-2xl font-semibold tracking-tight">Sobre o projeto</h1>
        <p className="mt-3 leading-relaxed text-zinc-600 dark:text-zinc-400">
          O Maratona é o projeto final da disciplina Desenvolvimento de Interfaces Dinâmicas e Reativas: um guia de
          séries que consome a API pública TVMaze, com navegação SPA, tema claro/escuro e layout responsivo.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {tecnologias.map((t) => (
          <Card key={t.nome} className="p-4">
            <h2 className="text-sm font-medium">{t.nome}</h2>
            <p className="mt-0.5 text-sm text-zinc-500">{t.descricao}</p>
          </Card>
        ))}
      </div>
    </div>
  )
}

export default Sobre
