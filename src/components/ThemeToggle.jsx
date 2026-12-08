import { useTheme } from '../hooks/useTheme.js'
import { IconeLua, IconeSol } from './Icones.jsx'

function ThemeToggle() {
  const { tema, alternarTema } = useTheme()
  const escuro = tema === 'escuro'

  return (
    <button
      onClick={alternarTema}
      className="rounded-md p-2 text-zinc-500 transition hover:text-zinc-900 dark:hover:text-zinc-100"
      aria-label={escuro ? 'Ativar tema claro' : 'Ativar tema escuro'}
      title={escuro ? 'Tema claro' : 'Tema escuro'}
    >
      {escuro ? <IconeSol /> : <IconeLua />}
    </button>
  )
}

export default ThemeToggle
