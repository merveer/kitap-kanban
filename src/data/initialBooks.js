export const COLUMNS = [
  {
    id: 'to-read',
    title: 'Okunacak',
    subtitle: 'Okuma listendeki kitaplar',
    accent: 'amber',
    badgeClass:
      'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300 border-amber-200 dark:border-amber-800/60',
    dotClass: 'bg-amber-500',
    ringClass: 'ring-amber-400/50',
  },
  {
    id: 'reading',
    title: 'Okunuyor',
    subtitle: 'Şu an devam ettiklerin',
    accent: 'indigo',
    badgeClass:
      'bg-indigo-100 text-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800/60',
    dotClass: 'bg-indigo-500',
    ringClass: 'ring-indigo-400/50',
  },
  {
    id: 'completed',
    title: 'Bitti',
    subtitle: 'Tamamladığın kitaplar',
    accent: 'emerald',
    badgeClass:
      'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800/60',
    dotClass: 'bg-emerald-500',
    ringClass: 'ring-emerald-400/50',
  },
]

export const GENRES = [
  'Roman',
  'Bilim Kurgu',
  'Klasik',
  'Tarih & Bilim',
  'Kişisel Gelişim',
  'Yazılım & Teknoloji',
  'Felsefe',
  'Biyografi',
]

export const GENRE_STYLES = {
  Roman:
    'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/50 dark:text-rose-300 dark:border-rose-800/50',
  'Bilim Kurgu':
    'bg-violet-50 text-violet-700 border-violet-200 dark:bg-violet-950/50 dark:text-violet-300 dark:border-violet-800/50',
  Klasik:
    'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800/50',
  'Tarih & Bilim':
    'bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-950/50 dark:text-sky-300 dark:border-sky-800/50',
  'Kişisel Gelişim':
    'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800/50',
  'Yazılım & Teknoloji':
    'bg-cyan-50 text-cyan-700 border-cyan-200 dark:bg-cyan-950/50 dark:text-cyan-300 dark:border-cyan-800/50',
  Felsefe:
    'bg-fuchsia-50 text-fuchsia-700 border-fuchsia-200 dark:bg-fuchsia-950/50 dark:text-fuchsia-300 dark:border-fuchsia-800/50',
  Biyografi:
    'bg-orange-50 text-orange-700 border-orange-200 dark:bg-orange-950/50 dark:text-orange-300 dark:border-orange-800/50',
}

export const COVER_THEMES = [
  {
    id: 'crimson',
    label: 'Bordo',
    gradient: 'from-rose-700 via-red-800 to-rose-950',
    accent: 'text-rose-200',
  },
  {
    id: 'indigo',
    label: 'Gece Mavisi',
    gradient: 'from-indigo-600 via-blue-800 to-slate-950',
    accent: 'text-indigo-200',
  },
  {
    id: 'emerald',
    label: 'Zümrüt',
    gradient: 'from-emerald-600 via-teal-800 to-emerald-950',
    accent: 'text-emerald-200',
  },
  {
    id: 'amber',
    label: 'Kehribar',
    gradient: 'from-amber-600 via-orange-700 to-stone-900',
    accent: 'text-amber-100',
  },
  {
    id: 'violet',
    label: 'Mor',
    gradient: 'from-violet-600 via-purple-800 to-indigo-950',
    accent: 'text-violet-200',
  },
  {
    id: 'slate',
    label: 'Antrasit',
    gradient: 'from-slate-600 via-slate-800 to-zinc-950',
    accent: 'text-slate-200',
  },
]

export const INITIAL_BOOKS = [
  {
    id: 'book-1',
    title: 'Saatleri Ayarlama Enstitüsü',
    author: 'Ahmet Hamdi Tanpınar',
    genre: 'Klasik',
    status: 'to-read',
    totalPages: 382,
    currentPage: 0,
    rating: 0,
    coverTheme: 'amber',
    coverUrl: '',
    notes: 'Modernleşme ve zaman kavramı üzerine ironik bir başyapıt. Hafta sonu başlamayı planlıyorum.',
    createdAt: '2026-12-01T10:00:00.000Z',
  },
  {
    id: 'book-2',
    title: 'Clean Code',
    author: 'Robert C. Martin',
    genre: 'Yazılım & Teknoloji',
    status: 'to-read',
    totalPages: 464,
    currentPage: 0,
    rating: 0,
    coverTheme: 'slate',
    coverUrl: '',
    notes: 'Temiz fonksiyon yazımı, isimlendirme standartları ve yeniden düzenleme pratikleri.',
    createdAt: '2026-12-03T14:30:00.000Z',
  },
  {
    id: 'book-3',
    title: 'Dune',
    author: 'Frank Herbert',
    genre: 'Bilim Kurgu',
    status: 'reading',
    totalPages: 712,
    currentPage: 428,
    rating: 5,
    coverTheme: 'indigo',
    coverUrl: '',
    notes: 'Arrakis gezegenindeki ekoloji, siyaset ve felsefe kurgusu olağanüstü sürükleyici.',
    createdAt: '2026-11-20T09:15:00.000Z',
  },
  {
    id: 'book-4',
    title: 'Sapiens',
    author: 'Yuval Noah Harari',
    genre: 'Tarih & Bilim',
    status: 'reading',
    totalPages: 412,
    currentPage: 195,
    rating: 4,
    coverTheme: 'emerald',
    coverUrl: '',
    notes: 'Bilişsel devrim ve tarım devrimi bölümleri çok ufuk açıcıydı.',
    createdAt: '2026-11-28T18:45:00.000Z',
  },
  {
    id: 'book-5',
    title: 'Kürk Mantolu Madonna',
    author: 'Sabahattin Ali',
    genre: 'Roman',
    status: 'completed',
    totalPages: 160,
    currentPage: 160,
    rating: 5,
    coverTheme: 'crimson',
    coverUrl: '',
    notes: 'Raif Efendi ve Maria Puder’in unutulmaz hikâyesi. Her satırı derin bir iç dünyayı anlatıyor.',
    createdAt: '2026-11-05T11:20:00.000Z',
  },
  {
    id: 'book-6',
    title: '1984',
    author: 'George Orwell',
    genre: 'Bilim Kurgu',
    status: 'completed',
    totalPages: 352,
    currentPage: 352,
    rating: 5,
    coverTheme: 'violet',
    coverUrl: '',
    notes: 'Distopya edebiyatının zirvesi. Dilin düşünce üzerindeki etkisini çarpıcı biçimde gösteriyor.',
    createdAt: '2026-10-18T16:00:00.000Z',
  },
]
