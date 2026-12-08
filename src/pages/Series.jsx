import { useEffect, useState } from 'react'
import { listarSeries } from '../services/api.js'
import SerieCard from '../components/SerieCard.jsx'
import { Carregando, MensagemErro } from '../components/Feedback.jsx'

function Series() {
  const [series, setSeries] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState(null)
  const [tentativa, setTentativa] = useState(0)

  useEffect(() => {
    const controle = new AbortController()

    async function carregar() {
      setCarregando(true)
      setErro(null)
      try {
        const lista = await listarSeries(0, { signal: controle.signal })
        setSeries(lista.slice(0, 24))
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
    <div>
      <h1 className="text-2xl font-semibold tracking-tight">Séries</h1>
      <p className="mt-1 text-sm text-zinc-500">Catálogo carregado da API TVMaze.</p>

      <div className="mt-8">
        {carregando && <Carregando texto="Carregando catálogo..." />}
        {erro && <MensagemErro mensagem={erro} onTentarNovamente={() => setTentativa((t) => t + 1)} />}
        {!carregando && !erro && (
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-6">
            {series.map((serie) => <SerieCard key={serie.id} serie={serie} />)}
          </div>
        )}
      </div>
    </div>
  )
}

export default Series
