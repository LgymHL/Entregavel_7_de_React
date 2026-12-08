import { useEffect, useState } from 'react'
import { ThemeContext } from './ThemeContext.js'

const CHAVE = 'maratona:tema'

function temaInicial() {
  // Preferência salva no localStorage; sem preferência, o app abre no tema escuro
  const salvo = localStorage.getItem(CHAVE)
  return salvo === 'claro' ? 'claro' : 'escuro'
}

export function ThemeProvider({ children }) {
  const [tema, setTema] = useState(temaInicial)

  // Sincroniza o tema com o <html class="dark"> (Tailwind darkMode: 'class') e com o localStorage
  useEffect(() => {
    document.documentElement.classList.toggle('dark', tema === 'escuro')
    localStorage.setItem(CHAVE, tema)
  }, [tema])

  const alternarTema = () => setTema((atual) => (atual === 'escuro' ? 'claro' : 'escuro'))

  return (
    <ThemeContext.Provider value={{ tema, alternarTema }}>
      {children}
    </ThemeContext.Provider>
  )
}
