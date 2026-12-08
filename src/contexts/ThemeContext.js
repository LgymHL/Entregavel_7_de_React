import { createContext } from 'react'

// Contexto do tema (claro/escuro). O Provider fica em ThemeProvider.jsx
// e o acesso é feito pelo hook useTheme (src/hooks/useTheme.js).
export const ThemeContext = createContext(null)
