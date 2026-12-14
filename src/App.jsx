import { useState, useMemo, useEffect, useCallback } from 'react'
import { COLUMNS, INITIAL_BOOKS } from './data/initialBooks'
import { useLocalStorage } from './hooks/useLocalStorage'
import { Header } from './components/Header'
import { StatsBar } from './components/StatsBar'
import { FilterBar } from './components/FilterBar'
import { KanbanColumn } from './components/KanbanColumn'
import { BookModal } from './components/BookModal'
import { DeleteConfirmModal } from './components/DeleteConfirmModal'
import { Toast } from './components/Toast'

export default function App() {
  const [books, setBooks] = useLocalStorage('kitap-kanban-books-v1', INITIAL_BOOKS)
  const [yearlyGoal, setYearlyGoal] = useLocalStorage('kitap-kanban-goal-v1', 12)
  const [darkMode, setDarkMode] = useLocalStorage('kitap-kanban-theme-v1', false)

  const [searchQuery, setSearchQuery] = useState('')
  const [selectedGenre, setSelectedGenre] = useState('all')
  const [sortBy, setSortBy] = useState('newest')

  const [modalOpen, setModalOpen] = useState(false)
  const [modalInitialStatus, setModalInitialStatus] = useState('to-read')
  const [editingBook, setEditingBook] = useState(null)
  const [bookToDelete, setBookToDelete] = useState(null)
  const [toast, setToast] = useState(null)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', Boolean(darkMode))
  }, [darkMode])

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type })
  }, [])

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(null), 3000)
    return () => clearTimeout(timer)
  }, [toast])

  // Filtered and sorted books
  const filteredBooks = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()

    const list = books.filter((book) => {
      const matchesGenre =
        selectedGenre === 'all' || book.genre === selectedGenre
      const matchesQuery =
        !query ||
        book.title.toLowerCase().includes(query) ||
        book.author.toLowerCase().includes(query) ||
        (book.notes && book.notes.toLowerCase().includes(query))
      return matchesGenre && matchesQuery
    })

    return [...list].sort((a, b) => {
      if (sortBy === 'title') {
        return a.title.localeCompare(b.title, 'tr')
      }
      if (sortBy === 'rating') {
        return (b.rating || 0) - (a.rating || 0)
      }
      if (sortBy === 'progress') {
        const progA = a.totalPages ? (a.currentPage || 0) / a.totalPages : 0
        const progB = b.totalPages ? (b.currentPage || 0) / b.totalPages : 0
        return progB - progA
      }
      return new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
    })
  }, [books, searchQuery, selectedGenre, sortBy])

  const hasActiveFilters = searchQuery.trim() !== '' || selectedGenre !== 'all'

  const handleOpenAddModal = (status = 'to-read') => {
    setEditingBook(null)
    setModalInitialStatus(status)
    setModalOpen(true)
  }

  const handleEditBook = (book) => {
    setEditingBook(book)
    setModalOpen(true)
  }

  const handleSaveBook = (formData) => {
    if (editingBook) {
      setBooks((prev) =>
        prev.map((item) =>
          item.id === editingBook.id ? { ...item, ...formData } : item
        )
      )
      showToast(`"${formData.title}" güncellendi.`)
    } else {
      const newBook = {
        ...formData,
        id: `book-${Date.now()}`,
        createdAt: new Date().toISOString(),
      }
      setBooks((prev) => [newBook, ...prev])
      showToast(`"${formData.title}" panoya eklendi.`)
    }
    setModalOpen(false)
    setEditingBook(null)
  }

  const handleMoveStatus = (bookId, targetStatus) => {
    const targetCol = COLUMNS.find((c) => c.id === targetStatus)
    setBooks((prev) =>
      prev.map((book) => {
        if (book.id !== bookId || book.status === targetStatus) return book
        let nextPage = book.currentPage || 0
        if (targetStatus === 'completed') nextPage = book.totalPages
        if (targetStatus === 'to-read') nextPage = 0
        return { ...book, status: targetStatus, currentPage: nextPage }
      })
    )
    if (targetCol) {
      showToast(`Kitap "${targetCol.title}" sütununa taşındı.`, 'info')
    }
  }

  const handleQuickProgress = (bookId, delta) => {
    let completedTitle = null
    setBooks((prev) =>
      prev.map((book) => {
        if (book.id !== bookId) return book
        const total = Number(book.totalPages) || 1
        const nextPage = Math.min(total, (Number(book.currentPage) || 0) + delta)
        if (nextPage >= total) {
          completedTitle = book.title
          return { ...book, currentPage: total, status: 'completed' }
        }
        return { ...book, currentPage: nextPage }
      })
    )
    if (completedTitle) {
      showToast(`Tebrikler! "${completedTitle}" tamamlandı.`)
    } else {
      showToast(`+${delta} sayfa ilerleme kaydedildi.`, 'info')
    }
  }

  const handleRateBook = (bookId, rating) => {
    setBooks((prev) =>
      prev.map((book) => (book.id === bookId ? { ...book, rating } : book))
    )
  }

  const handleConfirmDelete = (bookId) => {
    const target = books.find((b) => b.id === bookId)
    setBooks((prev) => prev.filter((b) => b.id !== bookId))
    setBookToDelete(null)
    if (target) {
      showToast(`"${target.title}" silindi.`, 'info')
    }
  }

  const handleExportJson = () => {
    const payload = {
      app: 'KitapKanban',
      exportedAt: new Date().toISOString(),
      yearlyGoal,
      books,
    }
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'kitap-kanban-yedek.json'
    link.click()
    URL.revokeObjectURL(url)
    showToast('Kütüphane yedeği JSON olarak indirildi.')
  }

  const handleImportJson = (file) => {
    const reader = new FileReader()
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target.result)
        const importedBooks = Array.isArray(parsed) ? parsed : parsed.books
        if (!Array.isArray(importedBooks)) {
          throw new Error('Geçersiz dosya biçimi')
        }
        setBooks(importedBooks)
        if (parsed.yearlyGoal) setYearlyGoal(Number(parsed.yearlyGoal) || 12)
        showToast(`${importedBooks.length} kitap başarıyla içe aktarıldı.`)
      } catch {
        showToast('JSON dosyası okunamadı. Lütfen geçerli bir yedek seçin.', 'error')
      }
    }
    reader.readAsText(file)
  }

  const handleResetDemo = () => {
    setBooks(INITIAL_BOOKS)
    setYearlyGoal(12)
    setSearchQuery('')
    setSelectedGenre('all')
    showToast('Örnek kitap verileri geri yüklendi.', 'info')
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors duration-200 dark:bg-slate-950 dark:text-slate-100">
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode((prev) => !prev)}
        onOpenAddModal={() => handleOpenAddModal('to-read')}
        onExportJson={handleExportJson}
        onImportJson={handleImportJson}
        onResetDemo={handleResetDemo}
      />

      <main className="mx-auto max-w-7xl space-y-5 px-4 py-6 sm:px-6 lg:px-8">
        <StatsBar
          books={books}
          yearlyGoal={yearlyGoal}
          onGoalChange={setYearlyGoal}
        />

        <FilterBar
          selectedGenre={selectedGenre}
          onGenreChange={setSelectedGenre}
          sortBy={sortBy}
          onSortChange={setSortBy}
          hasActiveFilters={hasActiveFilters}
          onClearFilters={() => {
            setSearchQuery('')
            setSelectedGenre('all')
          }}
          visibleCount={filteredBooks.length}
          totalCount={books.length}
        />

        {/* 3-Column Kanban Board */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {COLUMNS.map((column) => (
            <KanbanColumn
              key={column.id}
              column={column}
              books={filteredBooks.filter((b) => b.status === column.id)}
              onAddToColumn={handleOpenAddModal}
              onMoveStatus={handleMoveStatus}
              onEdit={handleEditBook}
              onRequestDelete={setBookToDelete}
              onQuickProgress={handleQuickProgress}
              onRate={handleRateBook}
              onDropBook={handleMoveStatus}
            />
          ))}
        </div>
      </main>

      <footer className="mt-10 border-t border-slate-200/80 bg-white/60 py-5 text-center text-xs text-slate-500 dark:border-slate-800/80 dark:bg-slate-950/60 dark:text-slate-400">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 sm:flex-row sm:px-6 lg:px-8">
          <p>
            <span className="font-semibold text-slate-700 dark:text-slate-200">
              KitapKanban
            </span>{' '}
            — TNCGroup Web Geliştirme; Yapay Zeka Proje Yönergesi kapsamında
            geliştirilmiştir.
          </p>
          <p>React • Vite • Tailwind CSS • LocalStorage</p>
        </div>
      </footer>

      <BookModal
        isOpen={modalOpen}
        initialStatus={modalInitialStatus}
        editingBook={editingBook}
        onClose={() => {
          setModalOpen(false)
          setEditingBook(null)
        }}
        onSave={handleSaveBook}
      />

      <DeleteConfirmModal
        book={bookToDelete}
        onCancel={() => setBookToDelete(null)}
        onConfirm={handleConfirmDelete}
      />

      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  )
}
