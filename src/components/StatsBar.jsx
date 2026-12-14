import {
  Library,
  BookMarked,
  BookOpenCheck,
  FileText,
  Target,
  Minus,
  Plus,
} from 'lucide-react'

export function StatsBar({ books, yearlyGoal, onGoalChange }) {
  const totalBooks = books.length
  const readingCount = books.filter((b) => b.status === 'reading').length
  const completedCount = books.filter((b) => b.status === 'completed').length
  const totalPagesRead = books.reduce((sum, b) => {
    if (b.status === 'completed') return sum + (Number(b.totalPages) || 0)
    return sum + (Number(b.currentPage) || 0)
  }, 0)

  const goalPercent =
    yearlyGoal > 0 ? Math.min(100, Math.round((completedCount / yearlyGoal) * 100)) : 0

  return (
    <section
      aria-label="Okuma İstatistikleri"
      className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-5"
    >
      <div className="flex items-center gap-3.5 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900/90">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200">
          <Library className="h-5 w-5" />
        </div>
        <div>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Toplam Kitap
          </p>
          <p className="text-2xl font-extrabold text-slate-900 dark:text-white">
            {totalBooks}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3.5 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900/90">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400">
          <BookMarked className="h-5 w-5" />
        </div>
        <div>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Şu An Okunuyor
          </p>
          <p className="text-2xl font-extrabold text-slate-900 dark:text-white">
            {readingCount}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3.5 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900/90">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400">
          <BookOpenCheck className="h-5 w-5" />
        </div>
        <div>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Tamamlanan
          </p>
          <p className="text-2xl font-extrabold text-slate-900 dark:text-white">
            {completedCount}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3.5 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900/90">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600 dark:bg-amber-950/60 dark:text-amber-400">
          <FileText className="h-5 w-5" />
        </div>
        <div>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Okunan Sayfa
          </p>
          <p className="text-2xl font-extrabold text-slate-900 dark:text-white">
            {totalPagesRead.toLocaleString('tr-TR')}
          </p>
        </div>
      </div>

      {/* Yearly Goal Card */}
      <div className="flex flex-col justify-between gap-2 rounded-2xl border border-indigo-200/80 bg-gradient-to-br from-indigo-50/90 to-violet-50/70 p-4 shadow-xs sm:col-span-2 xl:col-span-1 dark:border-indigo-900/60 dark:from-indigo-950/50 dark:to-violet-950/40">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-indigo-800 dark:text-indigo-300">
            <Target className="h-4 w-4" />
            <span>Yıllık Hedef</span>
          </div>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => onGoalChange(Math.max(1, yearlyGoal - 1))}
              aria-label="Hedefi azalt"
              className="flex h-6 w-6 items-center justify-center rounded-md bg-white/80 text-indigo-700 shadow-2xs transition hover:bg-white dark:bg-slate-900/80 dark:text-indigo-300 dark:hover:bg-slate-800"
            >
              <Minus className="h-3 w-3" />
            </button>
            <span className="min-w-[2.4rem] text-center text-xs font-bold text-indigo-950 dark:text-indigo-100">
              {completedCount}/{yearlyGoal}
            </span>
            <button
              type="button"
              onClick={() => onGoalChange(yearlyGoal + 1)}
              aria-label="Hedefi artır"
              className="flex h-6 w-6 items-center justify-center rounded-md bg-white/80 text-indigo-700 shadow-2xs transition hover:bg-white dark:bg-slate-900/80 dark:text-indigo-300 dark:hover:bg-slate-800"
            >
              <Plus className="h-3 w-3" />
            </button>
          </div>
        </div>
        <div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-indigo-200/70 dark:bg-indigo-950">
            <div
              className="h-full rounded-full bg-gradient-to-r from-indigo-600 to-violet-500 transition-all duration-500"
              style={{ width: `${goalPercent}%` }}
            />
          </div>
          <p className="mt-1 text-right text-[11px] font-semibold text-indigo-700 dark:text-indigo-300">
            %{goalPercent} tamamlandı
          </p>
        </div>
      </div>
    </section>
  )
}
