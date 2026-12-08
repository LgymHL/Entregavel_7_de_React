import { useEffect, useState } from 'react'
import { listarSeries } from '../services/api.js'
import Button from '../components/Button.jsx'
import SerieCard from '../components/SerieCard.jsx'
import { Carregando, MensagemErro } from '../components/Feedback.jsx'
import { IconeSetaDireita } from '../components/Icones.jsx'

function Home() {
  const [destaques, setDestaques] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState(null)
  const [tentativa, setTentativa] = useState(0)

  useEffect(() => {
    const controle = new AbortController()

    async function carregar() {
      setCarregando(true)
      setErro(null)
      try {
        const series = await listarSeries(0, { signal: controle.signal })
        const maisBemAvaliadas = series
          .filter((s) => s.nota && s.imagem)
          .sort((a, b) => b.nota - a.nota)
          .slice(0, 6)
        setDestaques(maisBemAvaliadas)
      } catch (e) {
        if (e.name !== 'AbortError') setErro(e.message)
      } finally {
        if (!controle.signal.aborted) setCarregando(false)
      }
    }

    carregar()
    return () => controle.abort()
  }, [tentativa])

  return (
    <div className="space-y-16">
      <section className="max-w-2xl pt-6">
        <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">A próxima série para maratonar.</h1>
        <p className="mt-4 text-zinc-600 dark:text-zinc-400">
          Notas, gêneros e sinopses de milhares de séries, direto da API TVMaze.
        </p>
        <div className="mt-8 flex gap-2">
          <Button to="/series" size="lg">Explorar séries <IconeSetaDireita /></Button>
          <Button to="/sobre" size="lg" variant="secondary">Sobre</Button>
        </div>
      </section>

      <section>
        <h2 className="mb-5 text-sm text-zinc-500">Mais bem avaliadas</h2>
        {carregando && <Carregando texto="Buscando destaques..." />}
        {erro && <MensagemErro mensagem={erro} onTentarNovamente={() => setTentativa((t) => t + 1)} />}
        {!carregando && !erro && (
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-6">
            {destaques.map((serie) => <SerieCard key={serie.id} serie={serie} />)}
          </div>
        )}
      </section>
    </div>
  )
}

export default Home
