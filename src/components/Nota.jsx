import { IconeEstrela } from './Icones.jsx'

function Nota({ valor, className = '' }) {
  if (!valor) return null

  return (
    <span className={`inline-flex items-center gap-1 tabular-nums ${className}`}>
      <IconeEstrela preenchido className="h-3 w-3 text-amber-400" />
      {valor.toFixed(1)}
    </span>
  )
}

export default Nota
