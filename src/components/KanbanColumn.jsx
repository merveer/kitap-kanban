import { useState } from 'react'
import { Plus, BookOpen } from 'lucide-react'
import { BookCard } from './BookCard'

export function KanbanColumn({
  column,
  books,
  onAddToColumn,
  onMoveStatus,
  onEdit,
  onRequestDelete,
  onQuickProgress,
  onRate,
  onDropBook,
}) {
  const [isDragOver, setIsDragOver] = useState(false)

  const handleDragStart = (e, bookId) => {
    e.dataTransfer.setData('text/plain', bookId)
    e.dataTransfer.effectAllowed = 'move'
  }

  const handleDragOver = (e) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
    if (!isDragOver) setIsDragOver(true)
  }

  const handleDragLeave = (e) => {
    if (!e.currentTarget.contains(e.relatedTarget)) {
      setIsDragOver(false)
    }
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setIsDragOver(false)
    const bookId = e.dataTransfer.getData('text/plain')
    if (bookId) {
      onDropBook(bookId, column.id)
    }
  }

  return (
    <section
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      aria-label={`${column.title} sütunu`}
      className={`flex min-h-[420px] flex-col rounded-2xl border bg-slate-100/75 p-3.5 transition-all dark:bg-slate-900/50 ${
        isDragOver
          ? `border-indigo-400 ring-2 ${column.ringClass} bg-indigo-50/50 dark:border-indigo-500 dark:bg-indigo-950/30`
          : 'border-slate-200/80 dark:border-slate-800/90'
      }`}
    >
      {/* Column Header */}
      <div className="mb-3.5 flex items-center justify-between gap-2 px-1">
        <div className="flex items-center gap-2.5">
          <span className={`h-2.5 w-2.5 rounded-full ${column.dotClass}`} />
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-extrabold tracking-tight text-slate-900 dark:text-white">
                {column.title}
              </h2>
              <span
                className={`inline-flex h-5 min-w-[1.4rem] items-center justify-center rounded-full border px-1.5 text-[11px] font-bold ${column.badgeClass}`}
              >
                {books.length}
              </span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              {column.subtitle}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onAddToColumn(column.id)}
          title={`${column.title} listesine kitap ekle`}
          className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200/80 bg-white text-slate-500 shadow-2xs transition hover:border-indigo-300 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:border-indigo-500 dark:hover:text-indigo-400"
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>

      {/* Cards List */}
      <div className="flex flex-1 flex-col gap-3">
        {books.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center rounded-xl border border-dashed border-slate-300/90 bg-white/50 p-6 text-center dark:border-slate-700/80 dark:bg-slate-900/30">
            <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-400 dark:bg-slate-800 dark:text-slate-500">
              <BookOpen className="h-5 w-5" />
            </div>
            <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">
              Bu sütunda kitap yok
            </p>
            <p className="mt-1 text-[11px] text-slate-400 dark:text-slate-500">
              Yeni kitap ekleyin veya başka bir sütundan buraya sürükleyin.
            </p>
            <button
              type="button"
              onClick={() => onAddToColumn(column.id)}
              className="mt-3 inline-flex items-center gap-1 rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-indigo-600 shadow-2xs ring-1 ring-slate-200 transition hover:bg-indigo-50 dark:bg-slate-800 dark:text-indigo-400 dark:ring-slate-700 dark:hover:bg-slate-700"
            >
              <Plus className="h-3.5 w-3.5" />
              Kitap Ekle
            </button>
          </div>
        ) : (
          books.map((book) => (
            <BookCard
              key={book.id}
              book={book}
              onMoveStatus={onMoveStatus}
              onEdit={onEdit}
              onRequestDelete={onRequestDelete}
              onQuickProgress={onQuickProgress}
              onRate={onRate}
              onDragStart={handleDragStart}
            />
          ))
        )}
      </div>
    </section>
  )
}
