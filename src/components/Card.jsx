// Card base reutilizável (container com estilo padrão do app)
// A prop "as" permite escolher a tag renderizada (div, article, section...)
function Card({ as = 'div', className = '', children, ...props }) {
  const Tag = as

  return (
    <Tag
      className={`rounded-lg border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900/40 ${className}`}
      {...props}
    >
      {children}
    </Tag>
  )
}

export default Card
