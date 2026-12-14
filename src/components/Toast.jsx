import { CheckCircle2, Info, AlertCircle, X } from 'lucide-react'

export function Toast({ toast, onClose }) {
  if (!toast) return null

  const styles = {
    success:
      'border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-800/70 dark:bg-emerald-950/90 dark:text-emerald-100',
    info: 'border-indigo-200 bg-indigo-50 text-indigo-900 dark:border-indigo-800/70 dark:bg-indigo-950/90 dark:text-indigo-100',
    error:
      'border-rose-200 bg-rose-50 text-rose-900 dark:border-rose-800/70 dark:bg-rose-950/90 dark:text-rose-100',
  }

  const Icon =
    toast.type === 'error'
      ? AlertCircle
      : toast.type === 'info'
        ? Info
        : CheckCircle2

  return (
    <div className="fixed right-4 bottom-4 z-50 animate-[fadeIn_0.2s_ease-out]">
      <div
        className={`flex items-center gap-2.5 rounded-xl border px-4 py-3 text-sm font-medium shadow-lg backdrop-blur-md ${styles[toast.type] || styles.success}`}
      >
        <Icon className="h-4 w-4 shrink-0" />
        <span>{toast.message}</span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Bildirimi kapat"
          className="ml-1 rounded-md p-0.5 opacity-70 transition hover:opacity-100"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  )
}
