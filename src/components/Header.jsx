import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import ThemeToggle from './ThemeToggle.jsx'
import { IconeFechar, IconeMenu } from './Icones.jsx'

const linksMenu = [
  { to: '/', rotulo: 'Início', end: true },
  { to: '/series', rotulo: 'Séries' },
  { to: '/sobre', rotulo: 'Sobre' },
]

const classeLink = ({ isActive }) =>
  `block rounded-md px-3 py-1.5 text-sm transition ${
    isActive
      ? 'text-zinc-900 dark:text-zinc-100'
      : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100'
  }`

function Header() {
  const [menuAberto, setMenuAberto] = useState(false)

  return (
    <header className="sticky top-0 z-30 border-b border-zinc-200 bg-zinc-50/90 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/90">
      <nav className="mx-auto flex max-w-6xl items-center gap-4 px-5 py-3">
        <Link to="/" className="text-sm font-semibold tracking-tight">maratona</Link>

        <ul className="ml-auto hidden items-center md:flex">
          {linksMenu.map((l) => (
            <li key={l.to}>
              <NavLink to={l.to} end={l.end} className={classeLink}>{l.rotulo}</NavLink>
            </li>
          ))}
        </ul>

        <div className="ml-auto flex items-center md:ml-0">
          <ThemeToggle />
          <button
            onClick={() => setMenuAberto(!menuAberto)}
            className="rounded-md p-2 text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 md:hidden"
            aria-label="Abrir menu"
            aria-expanded={menuAberto}
          >
            {menuAberto ? <IconeFechar /> : <IconeMenu />}
          </button>
        </div>
      </nav>

      {menuAberto && (
        <ul className="border-t border-zinc-200 px-3 py-2 dark:border-zinc-800 md:hidden">
          {linksMenu.map((l) => (
            <li key={l.to}>
              <NavLink to={l.to} end={l.end} className={classeLink} onClick={() => setMenuAberto(false)}>
                {l.rotulo}
              </NavLink>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}

export default Header
