import { Link } from 'react-router-dom'

const variantes = {
  primary: 'bg-zinc-900 text-white hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white',
  secondary:
    'border border-zinc-300 text-zinc-700 hover:border-zinc-500 hover:text-zinc-900 dark:border-zinc-700 dark:text-zinc-300 dark:hover:border-zinc-500 dark:hover:text-zinc-100',
  ghost: 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100',
  danger: 'bg-red-600 text-white hover:bg-red-500',
}

const tamanhos = {
  sm: 'h-8 px-3 text-xs',
  md: 'h-9 px-4 text-sm',
  lg: 'h-11 px-5 text-sm',
}

// Botão reutilizável: vira um <Link> do React Router quando recebe a prop "to"
function Button({ variant = 'primary', size = 'md', to, className = '', children, ...props }) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-md font-medium transition-colors
    focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 focus-visible:ring-offset-2
    focus-visible:ring-offset-zinc-50 dark:focus-visible:ring-offset-zinc-950
    disabled:pointer-events-none disabled:opacity-40 ${variantes[variant]} ${tamanhos[size]} ${className}`

  if (to) {
    return <Link to={to} className={classes} {...props}>{children}</Link>
  }

  return <button className={classes} {...props}>{children}</button>
}

export default Button
