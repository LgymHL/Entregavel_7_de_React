import { Link } from 'react-router-dom'
import Poster from './Poster.jsx'
import Nota from './Nota.jsx'

function SerieCard({ serie }) {
  return (
    <article className="group">
      <Link to={`/serie/${serie.id}`} className="block">
        <Poster src={serie.imagem} alt={`Pôster de ${serie.nome}`} className="transition group-hover:opacity-80" />
        <h3 className="mt-2.5 truncate text-sm">{serie.nome}</h3>
        <p className="mt-0.5 flex items-center gap-2 truncate text-xs text-zinc-500">
          <span>{serie.ano}</span>
          <Nota valor={serie.nota} />
          <span className="truncate">{serie.generos[0]}</span>
        </p>
      </Link>
    </article>
  )
}

export default SerieCard
