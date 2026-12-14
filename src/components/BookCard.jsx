import { useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Pencil,
  Trash2,
  Star,
  GripVertical,
  Plus,
  CheckCircle2,
  BookOpen,
} from 'lucide-react'
import { COVER_THEMES, GENRE_STYLES, COLUMNS } from '../data/initialBooks'

export function BookCard({
  book,
  onMoveStatus,
  onEdit,
  onRequestDelete,
  onQuickProgress,
  onRate,
  onDragStart,
}) {
  const [imageError, setImageError] = useState(false)

  const theme =
    COVER_THEMES.find((t) => t.id === book.coverTheme) || COVER_THEMES[0]
  const genreStyle =
    GENRE_STYLES[book.genre] ||
    'bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700'

  const colIndex = COLUMNS.findIndex((c) => c.id === book.status)
  const prevColumn = colIndex > 0 ? COLUMNS[colIndex - 1] : null
  const nextColumn = colIndex < COLUMNS.length - 1 ? COLUMNS[colIndex + 1] : null

  const totalPages = Math.max(1, Number(book.totalPages) || 1)
  const effectivePage =
    book.status === 'completed'
      ? totalPages
      : Math.min(totalPages, Math.max(0, Number(book.currentPage) || 0))
  const progressPercent = Math.round((effectivePage / totalPages) * 100)

  const showCoverImage = book.coverUrl && !imageError

  return (
    <article
      draggable
      onDragStart={(e) => onDragStart(e, book.id)}
      className="group relative flex flex-col gap-3 rounded-2xl border border-slate-200/90 bg-white p-3.5 shadow-xs transition duration-200 hover:-translate-y-0.5 hover:border-indigo-300/80 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-700/70"
    >
      {/* Top section: Book Cover + Main Info */}
      <div className="flex gap-3.5">
        {/* Book Cover Area */}
        <div
          className={`book-cover-spine relative h-28 w-20 shrink-0 rounded-lg shadow-md ${
            showCoverImage
              ? 'bg-slate-200 dark:bg-slate-800'
              : `bg-gradient-to-br ${theme.gradient}`
          }`}
        >
          {showCoverImage ? (
            <img
              src={book.coverUrl}
              alt={`${book.title} kapak görseli`}
              onError={() => setImageError(true)}
              className="h-full w-full rounded-lg object-cover"
            />
          ) : (
            <div className="flex h-full w-full flex-col justify-between p-2 pl-3 text-white">
              <span className="line-clamp-3 font-serif-title text-[11px] leading-tight font-bold drop-shadow-xs">
                {book.title}
              </span>
              <span
                className={`line-clamp-2 text-[9px] leading-tight font-medium opacity-90 ${theme.accent}`}
              >
                {book.author}
              </span>
            </div>
          )}
        </div>

        {/* Details */}
        <div className="flex min-w-0 flex-1 flex-col justify-between">
          <div>
            <div className="flex items-start justify-between gap-1.5">
              <span
                className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-semibold ${genreStyle}`}
              >
                {book.genre}
              </span>
              <div className="flex items-center gap-0.5 opacity-80 transition group-hover:opacity-100">
                <span
                  title="Sütunlar arasında sürükle"
                  className="cursor-grab p-1 text-slate-400 active:cursor-grabbing dark:text-slate-500"
                >
                  <GripVertical className="h-3.5 w-3.5" />
                </span>
                <button
                  type="button"
                  onClick={() => onEdit(book)}
                  title="Kitabı düzenle"
                  aria-label={`${book.title} kitabını düzenle`}
                  className="rounded-lg p-1 text-slate-400 transition hover:bg-slate-100 hover:text-indigo-600 dark:text-slate-500 dark:hover:bg-slate-800 dark:hover:text-indigo-400"
                >
                  <Pencil className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onRequestDelete(book)}
                  title="Kitabı sil"
                  aria-label={`${book.title} kitabını sil`}
                  className="rounded-lg p-1 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600 dark:text-slate-500 dark:hover:bg-rose-950/60 dark:hover:text-rose-400"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <h3 className="mt-1.5 line-clamp-2 text-sm leading-snug font-bold text-slate-900 dark:text-white">
              {book.title}
            </h3>
            <p className="mt-0.5 truncate text-xs font-medium text-slate-500 dark:text-slate-400">
              {book.author}
            </p>
          </div>

          {/* Interactive Star Rating */}
          <div className="mt-2 flex items-center justify-between gap-2">
            <div
              className="flex items-center gap-0.5"
              aria-label={`Puan: ${book.rating} / 5`}
            >
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => onRate(book.id, book.rating === star ? 0 : star)}
                  title={`${star} yıldız ver`}
                  className="rounded p-0.5 transition hover:scale-110"
                >
                  <Star
                    className={`h-3.5 w-3.5 ${
                      star <= (book.rating || 0)
                        ? 'fill-amber-400 text-amber-400'
                        : 'text-slate-300 dark:text-slate-700'
                    }`}
                  />
                </button>
              ))}
            </div>
            <span className="text-[11px] font-medium text-slate-400 dark:text-slate-500">
              {totalPages} sf.
            </span>
          </div>
        </div>
      </div>

      {/* Notes Preview */}
      {book.notes && (
        <p className="line-clamp-2 rounded-xl bg-slate-50 px-2.5 py-2 text-xs leading-relaxed text-slate-600 dark:bg-slate-800/70 dark:text-slate-300">
          “{book.notes}”
        </p>
      )}

      {/* Progress Section (for Reading & Completed) */}
      {book.status === 'reading' && (
        <div className="space-y-1.5 rounded-xl border border-indigo-100 bg-indigo-50/50 p-2.5 dark:border-indigo-900/50 dark:bg-indigo-950/30">
          <div className="flex items-center justify-between text-[11px] font-semibold">
            <span className="inline-flex items-center gap-1 text-indigo-700 dark:text-indigo-300">
              <BookOpen className="h-3 w-3" />
              {effectivePage} / {totalPages} sayfa
            </span>
            <span className="text-indigo-700 dark:text-indigo-300">
              %{progressPercent}
            </span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-indigo-200/70 dark:bg-indigo-950">
            <div
              className="h-full rounded-full bg-indigo-600 transition-all duration-300 dark:bg-indigo-400"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <div className="flex items-center justify-end gap-1.5 pt-0.5">
            <button
              type="button"
              onClick={() => onQuickProgress(book.id, 10)}
              className="inline-flex items-center gap-0.5 rounded-md bg-white px-2 py-0.5 text-[11px] font-semibold text-indigo-700 shadow-2xs ring-1 ring-indigo-200 transition hover:bg-indigo-600 hover:text-white dark:bg-slate-900 dark:text-indigo-300 dark:ring-indigo-800 dark:hover:bg-indigo-500 dark:hover:text-white"
            >
              <Plus className="h-2.5 w-2.5" />
              10 sf
            </button>
            <button
              type="button"
              onClick={() => onQuickProgress(book.id, 25)}
              className="inline-flex items-center gap-0.5 rounded-md bg-white px-2 py-0.5 text-[11px] font-semibold text-indigo-700 shadow-2xs ring-1 ring-indigo-200 transition hover:bg-indigo-600 hover:text-white dark:bg-slate-900 dark:text-indigo-300 dark:ring-indigo-800 dark:hover:bg-indigo-500 dark:hover:text-white"
            >
              <Plus className="h-2.5 w-2.5" />
              25 sf
            </button>
          </div>
        </div>
      )}

      {book.status === 'completed' && (
        <div className="flex items-center justify-between rounded-xl border border-emerald-200/70 bg-emerald-50/70 px-2.5 py-1.5 text-[11px] font-semibold text-emerald-700 dark:border-emerald-900/50 dark:bg-emerald-950/30 dark:text-emerald-300">
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="h-3.5 w-3.5" />
            Tamamlandı
          </span>
          <span>%100</span>
        </div>
      )}

      {/* Status Change Buttons */}
      <div className="flex items-center justify-between gap-2 border-t border-slate-100 pt-2.5 dark:border-slate-800">
        {prevColumn ? (
          <button
            type="button"
            onClick={() => onMoveStatus(book.id, prevColumn.id)}
            className="inline-flex flex-1 items-center justify-center gap-1 rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {prevColumn.title}
          </button>
        ) : (
          <div className="flex-1" />
        )}

        {nextColumn ? (
          <button
            type="button"
            onClick={() => onMoveStatus(book.id, nextColumn.id)}
            className="inline-flex flex-1 items-center justify-center gap-1 rounded-xl bg-indigo-600 px-2.5 py-1.5 text-xs font-semibold text-white shadow-2xs transition hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600"
          >
            {nextColumn.title}
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        ) : (
          <div className="flex-1" />
        )}
      </div>
    </article>
  )
}
