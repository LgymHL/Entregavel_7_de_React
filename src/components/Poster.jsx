import { IconeTela } from './Icones.jsx'

// Pôster da série com proporção 2:3 e um ícone quando a API não tem imagem
function Poster({ src, alt, className = '' }) {
  return (
    <div className={`aspect-[2/3] overflow-hidden rounded-md bg-zinc-200 dark:bg-zinc-900 ${className}`}>
      {src ? (
        <img src={src} alt={alt} loading="lazy" className="h-full w-full object-cover" />
      ) : (
        <div className="flex h-full items-center justify-center text-zinc-400 dark:text-zinc-600">
          <IconeTela className="h-8 w-8" />
        </div>
      )}
    </div>
  )
}

export default Poster
