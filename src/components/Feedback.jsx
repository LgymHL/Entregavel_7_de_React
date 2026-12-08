import { IconeAlerta } from './Icones.jsx'

export function Carregando({ texto = 'Carregando...' }) {
  return (
    <div role="status" className="flex flex-col items-center gap-3 py-16 text-sm text-zinc-500">
      <div className="h-6 w-6 animate-spin rounded-full border-2 border-zinc-300 border-t-zinc-700 dark:border-zinc-800 dark:border-t-zinc-300" />
      <p>{texto}</p>
    </div>
  )
}

export function MensagemErro({ mensagem, onTentarNovamente }) {
  return (
    <div role="alert" className="flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-sm dark:border-red-900 dark:bg-red-950/30">
      <IconeAlerta className="mt-0.5 h-4 w-4 shrink-0 text-red-500" />
      <div>
        <p className="font-medium text-red-700 dark:text-red-300">Não foi possível carregar</p>
        <p className="mt-0.5 text-red-600/80 dark:text-red-300/80">{mensagem}</p>
        {onTentarNovamente && (
          <button onClick={onTentarNovamente} className="mt-3 text-red-700 underline underline-offset-4 dark:text-red-300">
            Tentar novamente
          </button>
        )}
      </div>
    </div>
  )
}

export function Vazio({ Icone, titulo, children }) {
  return (
    <div className="flex flex-col items-center rounded-lg border border-dashed border-zinc-300 px-6 py-16 text-center dark:border-zinc-800">
      {Icone && <Icone className="h-6 w-6 text-zinc-400 dark:text-zinc-500" />}
      <h2 className="mt-4 font-medium">{titulo}</h2>
      {children && <div className="mt-1 text-sm text-zinc-500">{children}</div>}
    </div>
  )
}
