import { Filter, ArrowUpDown, X } from 'lucide-react'
import { GENRES } from '../data/initialBooks'

export function FilterBar({
  selectedGenre,
  onGenreChange,
  sortBy,
  onSortChange,
  hasActiveFilters,
  onClearFilters,
  visibleCount,
  totalCount,
}) {
  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-slate-200/80 bg-white px-4 py-3 shadow-xs md:flex-row md:items-center md:justify-between dark:border-slate-800 dark:bg-slate-900/90">
      {/* Genre Chips */}
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="mr-1 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
          <Filter className="h-3.5 w-3.5" />
          Kategori:
        </span>
        <button
          type="button"
          onClick={() => onGenreChange('all')}
          className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
            selectedGenre === 'all'
              ? 'bg-slate-900 text-white dark:bg-indigo-500 dark:text-white'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
          }`}
        >
          Tümü
        </button>
        {GENRES.map((genre) => (
          <button
            key={genre}
            type="button"
            onClick={() => onGenreChange(genre)}
            className={`rounded-full px-3 py-1 text-xs font-medium transition ${
              selectedGenre === genre
                ? 'bg-indigo-600 text-white shadow-2xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
            }`}
          >
            {genre}
          </button>
        ))}
      </div>

      {/* Sort & Reset */}
      <div className="flex shrink-0 items-center justify-between gap-2.5 md:justify-end">
        {hasActiveFilters && (
          <button
            type="button"
            onClick={onClearFilters}
            className="inline-flex items-center gap-1 rounded-lg bg-rose-50 px-2.5 py-1.5 text-xs font-semibold text-rose-600 transition hover:bg-rose-100 dark:bg-rose-950/50 dark:text-rose-300 dark:hover:bg-rose-950"
          >
            <X className="h-3.5 w-3.5" />
            Filtreyi Temizle ({visibleCount}/{totalCount})
          </button>
        )}

        <div className="flex items-center gap-1.5">
          <ArrowUpDown className="h-3.5 w-3.5 text-slate-400" />
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            aria-label="Sıralama ölçütü"
            className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 outline-none transition focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <option value="newest">En Yeni</option>
            <option value="title">Kitap Adı (A-Z)</option>
            <option value="rating">Puan (Yüksek → Düşük)</option>
            <option value="progress">İlerleme (%)</option>
          </select>
        </div>
      </div>
    </div>
  )
}
