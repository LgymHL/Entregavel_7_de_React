import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { obterSerie } from '../services/api.js'
import Button from '../components/Button.jsx'
import Poster from '../components/Poster.jsx'
import Nota from '../components/Nota.jsx'
import { Carregando, MensagemErro, Vazio } from '../components/Feedback.jsx'
import { IconeBusca, IconeSetaEsquerda } from '../components/Icones.jsx'

function SerieDetalhe() {
  const { id } = useParams()
  const [serie, setSerie] = useState(null)
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState(null)

  useEffect(() => {
    const controle = new AbortController()

    async function carregar() {
      setCarregando(true)
      setErro(null)
      try {
        setSerie(await obterSerie(id, { signal: controle.signal }))
      } catch (e) {
        if (e.name !== 'AbortError') setErro(e)
      } finally {
        if (!controle.signal.aborted) setCarregando(false)
      }
    }

    carregar()
    return () => controle.abort()
  }, [id])

  if (carregando) return <Carregando texto="Carregando série..." />

  if (erro?.status === 404) {
    return (
      <Vazio Icone={IconeBusca} titulo="Série não encontrada">
        <p>Não existe série com o ID {id}.</p>
        <Button to="/series" variant="secondary" className="mt-6">Voltar ao catálogo</Button>
      </Vazio>
    )
  }

  if (erro) return <MensagemErro mensagem={erro.message} />

  return (
    <div className="grid gap-8 md:grid-cols-[260px_1fr]">
      <Poster src={serie.imagemGrande} alt={`Pôster de ${serie.nome}`} className="max-w-[260px]" />
      <div className="space-y-4">
        <h1 className="text-3xl font-semibold tracking-tight">{serie.nome}</h1>
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-zinc-500">
          <span>{serie.ano}</span>
          <span>{serie.emissora}</span>
          <span>{serie.generos.join(', ') || 'Sem gênero'}</span>
          <Nota valor={serie.nota} className="text-zinc-700 dark:text-zinc-300" />
        </p>
        <p className="max-w-prose leading-relaxed text-zinc-700 dark:text-zinc-300">{serie.resumo || 'Sinopse indisponível.'}</p>
        <Button to="/series" variant="secondary"><IconeSetaEsquerda /> Voltar</Button>
      </div>
    </div>
  )
}

export default SerieDetalhe
