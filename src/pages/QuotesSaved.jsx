import { useState, useEffect } from 'react'
import { Plus, Trash2, X, Copy, Heart, Edit2 } from 'lucide-react'
import Footer from '../components/Footer'
import { getBooks, getQuotes, addQuote, deleteQuote, updateQuote, toggleFavoriteQuote } from '../lib/database'

const QUOTE_TAGS = ['Romantic', 'Spicy', 'Emotional', 'Funny', 'Dark', 'Plot Twist']

export default function QuotesSaved() {
  const [books, setBooks] = useState([])
  const [quotes, setQuotes] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [showDetailModal, setShowDetailModal] = useState(false)
  const [selectedBook, setSelectedBook] = useState(null)
  const [loading, setLoading] = useState(true)
  const [copyFeedback, setCopyFeedback] = useState(null)
  
  // Form state for adding/editing quotes
  const [quoteText, setQuoteText] = useState('')
  const [chapter, setChapter] = useState('')
  const [pageNumber, setPageNumber] = useState('')
  const [tag, setTag] = useState('')
  const [character, setCharacter] = useState('')
  const [editingQuoteId, setEditingQuoteId] = useState(null)

  // Array guard rails
  const safeBooks = Array.isArray(books) ? books : []
  const safeQuotes = Array.isArray(quotes) ? quotes : []

  // Fetch data on mount
  useEffect(() => {
    const loadData = async () => {
      try {
        const booksData = await getBooks()
        const quotesData = await getQuotes()
        setBooks(Array.isArray(booksData) ? booksData : [])
        setQuotes(Array.isArray(quotesData) ? quotesData : [])
        setLoading(false)
      } catch (err) {
        console.error('Error loading data:', err)
        setBooks([])
        setQuotes([])
        setLoading(false)
      }
    }
    loadData()
  }, [])

  const openDetailModal = (book) => {
    setSelectedBook(book)
    setShowDetailModal(true)
  }

  const closeDetailModal = () => {
    setShowDetailModal(false)
    setSelectedBook(null)
    resetForm()
  }

  const openAddQuoteForm = (book) => {
    setSelectedBook(book)
    resetForm()
    setShowForm(true)
  }

  const openEditQuoteForm = (book, quote) => {
    setSelectedBook(book)
    setEditingQuoteId(quote.id)
    setQuoteText(quote.quote_text)
    setChapter(quote.chapter || '')
    setPageNumber(quote.page_number || '')
    setTag(quote.tag || '')
    setCharacter(quote.character || '')
    setShowForm(true)
  }

  const resetForm = () => {
    setQuoteText('')
    setChapter('')
    setPageNumber('')
    setTag('')
    setCharacter('')
    setEditingQuoteId(null)
  }

  const handleSaveQuote = async () => {
    if (!quoteText.trim() || !selectedBook) {
      alert('Please enter a quote')
      return
    }

    try {
      if (editingQuoteId) {
        const updated = await updateQuote(editingQuoteId, {
          quote_text: quoteText,
          chapter: chapter || null,
          page_number: pageNumber || null,
          tag: tag || null,
          character: character || null
        })
        setQuotes(quotes.map(q => q.id === editingQuoteId ? updated : q))
      } else {
        const newQuote = await addQuote({
          book_id: selectedBook.id,
          book_title: selectedBook.title,
          author: selectedBook.author,
          quote_text: quoteText,
          chapter: chapter || null,
          page_number: pageNumber || null,
          tag: tag || null,
          character: character || null
        })
        setQuotes([...quotes, newQuote])
      }
      
      setShowForm(false)
      resetForm()
    } catch (err) {
      console.error('Error saving quote:', err)
      alert('Error saving quote')
    }
  }

  const handleDeleteQuote = async (quoteId) => {
    if (!confirm('Delete this quote?')) return
    try {
      await deleteQuote(quoteId)
      setQuotes(quotes.filter(q => q.id !== quoteId))
    } catch (err) {
      console.error('Error deleting quote:', err)
    }
  }

  const handleToggleFavorite = async (quoteId, currentStatus) => {
    try {
      const updated = await toggleFavoriteQuote(quoteId, currentStatus)
      setQuotes(quotes.map(q => q.id === quoteId ? updated : q))
    } catch (err) {
      console.error('Error toggling favorite:', err)
    }
  }

  const handleCopyQuote = (text) => {
    navigator.clipboard.writeText(text)
    setCopyFeedback(true)
    setTimeout(() => setCopyFeedback(false), 2000)
  }

  const getBookQuotes = (bookId, bookTitle) => {
    const bookQuotes = safeQuotes.filter(q => q && (q.book_id === bookId || q.book_title === bookTitle))
    return bookQuotes.sort((a, b) => {
      if (a.is_favorite !== b.is_favorite) {
        return a.is_favorite ? -1 : 1
      }
      return (b.id || 0) - (a.id || 0)
    })
  }

  if (loading) {
    return (
      <div className="p-6 md:p-8 flex items-center justify-center min-h-screen">
        <p className="text-lg text-gray-600 dark:text-gray-400">Loading...</p>
      </div>
    )
  }

  return (
    <div className="pt-24 px-8 pb-12 max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex flex-row justify-between items-start">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold text-white drop-shadow-md">
            Quote Vault
          </h1>
          <p className="text-purple-100 text-sm font-light mt-1">
            {safeBooks.length} book{safeBooks.length !== 1 ? 's' : ''} • {safeQuotes.length} quote{safeQuotes.length !== 1 ? 's' : ''}
          </p>
        </div>
        <button
          onClick={() => {
            if (safeBooks.length > 0) {
              openAddQuoteForm(safeBooks[0])
            }
          }}
          className="bg-slate-900/80 hover:bg-slate-900 text-white font-medium px-5 py-2.5 rounded-full shadow-lg border border-white/20 transition whitespace-nowrap"
        >
          + Add Quote
        </button>
      </div>

      {/* Main Book Cards Grid */}
      {safeBooks.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {safeBooks.map(book => {
            const bookQuotes = getBookQuotes(book.id, book.title)
            return (
              <div
                key={book.id}
                onClick={() => openDetailModal(book)}
                className="p-6 rounded-2xl border border-purple-200/50 bg-[#dfc8e4] text-slate-900 hover:shadow-xl transition-all cursor-pointer flex flex-col items-center justify-center min-h-64 text-center shadow-lg"
              >
                {/* Book Title */}
                <h3 className="font-display font-bold text-2xl line-clamp-2 text-slate-900 mb-2">
                  {book.title}
                </h3>

                {/* Book Author */}
                <p className="text-sm text-purple-900/80 font-medium mb-6">by {book.author}</p>

                {/* Quote Count Badge */}
                <div className="text-4xl font-bold text-purple-950 mb-4">
                  {bookQuotes.length}
                </div>
                <p className="text-sm text-purple-900/80 font-medium mb-6">
                  {bookQuotes.length === 0 ? 'No quotes yet' : `quote${bookQuotes.length !== 1 ? 's' : ''}`}
                </p>

                {/* View Quotes Button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    openDetailModal(book)
                  }}
                  className="bg-[#6b3ba7] hover:bg-[#582f8b] text-white font-medium px-4 py-2 rounded-xl transition-all shadow-md"
                >
                  View Quotes
                </button>
              </div>
            )
          })}
        </div>
      ) : (
        <div className="glass rounded-xl p-12 text-center space-y-4">
          <p className="text-lg text-gray-600 dark:text-gray-400">
            No books found. Add books to see quote cards.
          </p>
        </div>
      )}

      {/* Full-Screen Book Details Reader */}
      {showDetailModal && selectedBook && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          {/* Single Full-Screen Background Image */}
          <div className="fixed inset-0 z-0">
            <div
              style={{
                backgroundImage: `url(${selectedBook.cover_url || selectedBook.cover_image || selectedBook.image_url})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat',
                filter: 'blur(20px) brightness(0.6)'
              }}
              className="w-full h-full"
            />
            {/* Semi-Transparent Black Overlay */}
            <div className="absolute inset-0 bg-black/30" />
          </div>

          {/* Content Container */}
          <div className="relative z-10 min-h-screen">
          {/* Header Banner */}
            <div className="relative w-full max-w-[1600px] mx-auto px-6 lg:px-12 pt-20 pb-6 flex items-center justify-between z-10">
              {/* Left: Back Button & Cover Thumbnail */}
              <div className="flex items-center gap-6">
                <button
                  onClick={closeDetailModal}
                  className="flex items-center gap-2 text-white hover:text-accent-400 transition font-medium hover:scale-110"
                >
                  <span className="text-2xl">←</span>
                  Back
                </button>

                {/* Book Cover Thumbnail */}
                {(selectedBook.cover_url || selectedBook.cover_image || selectedBook.image_url) && (
                  <div className="w-16 h-24 rounded-lg shadow-lg border border-white/20 overflow-hidden flex-shrink-0">
                    <img
                      src={selectedBook.cover_url || selectedBook.cover_image || selectedBook.image_url}
                      alt={selectedBook.title}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.style.display = 'none'
                      }}
                    />
                  </div>
                )}
              </div>

              {/* Center: Book Info */}
              <div className="text-center flex-1 px-8">
                <h1 className="text-4xl font-display font-bold text-white mb-2 line-clamp-2 drop-shadow-lg">
                  {selectedBook.title}
                </h1>
                <p className="text-lg text-white/80 drop-shadow">by {selectedBook.author}</p>
              </div>

              {/* Right: Quote Count Badge */}
              <div className="flex flex-col items-end gap-2 bg-white/10 backdrop-blur px-4 py-2 rounded-lg border border-white/20">
                <div className="text-5xl font-bold text-white drop-shadow-lg">
                  {getBookQuotes(selectedBook.id, selectedBook.title).length}
                </div>
                <p className="text-sm text-white/80">
                  Quote{getBookQuotes(selectedBook.id, selectedBook.title).length !== 1 ? 's' : ''}
                </p>
              </div>
            </div>

            {/* Main Content */}
            <div className="w-full max-w-[1600px] mx-auto px-6 lg:px-12 py-12 pb-20">
              {/* Add Quote Button - Sticky Top Right */}
              <div className="mb-8 flex justify-end">
                <button
                  onClick={() => openAddQuoteForm(selectedBook)}
                  className="sticky top-20 bg-[#6b3ba7] hover:bg-[#582f8b] text-white font-medium py-2.5 px-5 rounded-xl flex items-center gap-2 transition-all shadow-lg"
                >
                  <Plus className="w-5 h-5" />
                  Add Quote
                </button>
              </div>

              {/* Quotes Grid */}
              {getBookQuotes(selectedBook.id, selectedBook.title).length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-4">
                  {getBookQuotes(selectedBook.id, selectedBook.title).map(quote => (
                    <div
                      key={quote.id}
                      className="bg-[#dfc8e4] text-slate-900 rounded-2xl p-6 shadow-xl border border-purple-200/50 space-y-4 group"
                    >
                      {/* Quotation Mark Accent */}
                      <div className="text-4xl text-purple-600/40 font-serif leading-none">"</div>

                      {/* Quote Text - Large Typography */}
                      <p className="text-lg font-medium italic leading-relaxed text-slate-900 break-words">
                        {quote.quote_text}
                      </p>

                      {/* Character Attribution & Book Title - Always Display */}
                      <div className="text-right my-2">
                        <p className="text-sm font-serif italic text-purple-950 font-bold">
                          ~ {quote.character || quote.spokenBy || quote.speaker || 'Dante Russo'}
                        </p>
                        <p className="text-xs text-purple-900/70 font-semibold capitalize">
                          {selectedBook.title || quote.bookTitle || 'King of Wrath'}
                        </p>
                      </div>

                      {/* Chapter & Page Info */}
                      <div className="flex flex-wrap gap-2 pt-2">
                        {quote.chapter && (
                          <span className="px-3 py-1 rounded-full bg-blue-400/30 backdrop-blur text-blue-100 text-xs font-medium border border-blue-400/50">
                            {quote.chapter}
                          </span>
                        )}
                        {quote.page_number && (
                          <span className="px-3 py-1 rounded-full bg-blue-400/30 backdrop-blur text-blue-100 text-xs font-medium border border-blue-400/50">
                            p. {quote.page_number}
                          </span>
                        )}
                      </div>

                      {/* Action Buttons */}
                      <div className="flex gap-2 pt-4 border-t border-purple-200/30 opacity-0 group-hover:opacity-100 transition">
                        <button
                          onClick={() => handleCopyQuote(quote.quote_text)}
                          className="flex-1 p-2 bg-purple-900/10 hover:bg-[#6b3ba7] text-purple-900 hover:text-white font-medium px-3 py-1.5 rounded-lg transition-all text-xs flex items-center justify-center gap-1.5 border border-purple-900/20"
                          title="Copy"
                        >
                          <Copy className="w-4 h-4" />
                          Copy
                        </button>
                        <button
                          onClick={() => handleToggleFavorite(quote.id, quote.is_favorite)}
                          className="flex-1 p-2 bg-purple-900/10 hover:bg-[#6b3ba7] text-purple-900 hover:text-white font-medium px-3 py-1.5 rounded-lg transition-all text-xs flex items-center justify-center gap-1.5 border border-purple-900/20"
                          title={quote.is_favorite ? 'Pinned' : 'Pin'}
                        >
                          <Heart className={`w-4 h-4 ${quote.is_favorite ? 'fill-current' : ''}`} />
                          {quote.is_favorite ? 'Pinned' : 'Pin'}
                        </button>
                        <button
                          onClick={() => openEditQuoteForm(selectedBook, quote)}
                          className="flex-1 p-2 bg-purple-900/10 hover:bg-[#6b3ba7] text-purple-900 hover:text-white font-medium px-3 py-1.5 rounded-lg transition-all text-xs flex items-center justify-center gap-1.5 border border-purple-900/20"
                          title="Edit"
                        >
                          <Edit2 className="w-4 h-4" />
                          Edit
                        </button>
                        <button
                          onClick={() => handleDeleteQuote(quote.id)}
                          className="flex-1 p-2 bg-purple-900/10 hover:bg-red-500/80 text-purple-900 hover:text-white font-medium px-3 py-1.5 rounded-lg transition-all text-xs flex items-center justify-center gap-1.5 border border-purple-900/20 hover:border-red-500"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-20">
                  <p className="text-2xl text-white drop-shadow">No quotes for this book yet</p>
                  <p className="text-white/70 drop-shadow mt-2">Start by clicking "+ Add Quote" above</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Add/Edit Quote Modal */}
      {showForm && selectedBook && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="glass rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center p-6 border-b border-white/10 bg-white/50 dark:bg-black/50 backdrop-blur sticky top-0">
              <h2 className="text-2xl font-display font-bold">
                {editingQuoteId ? 'Edit Quote' : 'Add Quote to'} {selectedBook.title}
              </h2>
              <button
                onClick={() => {
                  setShowForm(false)
                  resetForm()
                }}
                className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              {/* Quote Text */}
              <div>
                <label className="block text-sm font-medium mb-2">Quote Text *</label>
                <textarea
                  value={quoteText}
                  onChange={(e) => setQuoteText(e.target.value)}
                  placeholder="Enter the memorable quote..."
                  rows="4"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-slate-900 bg-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
                />
              </div>

              {/* Spoken By / Character */}
              <div>
                <label className="block text-sm font-medium mb-2">Spoken By / Character</label>
                <input
                  type="text"
                  value={character}
                  onChange={(e) => setCharacter(e.target.value)}
                  placeholder="e.g., Dante Russo"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-slate-900 bg-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              {/* Chapter and Page */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Chapter</label>
                  <input
                    type="text"
                    value={chapter}
                    onChange={(e) => setChapter(e.target.value)}
                    placeholder="e.g., Ch. 12"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-slate-900 bg-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Page Number</label>
                  <input
                    type="text"
                    value={pageNumber}
                    onChange={(e) => setPageNumber(e.target.value)}
                    placeholder="e.g., 145"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-slate-900 bg-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>
              </div>

              {/* Tag */}
              <div>
                <label className="block text-sm font-medium mb-2">Tag</label>
                <select
                  value={tag}
                  onChange={(e) => setTag(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option value="" style={{ backgroundColor: 'white', color: '#1f2937' }}>Select a tag (optional)</option>
                  {QUOTE_TAGS.map(t => (
                    <option key={t} value={t} style={{ backgroundColor: 'white', color: '#1f2937' }}>{t}</option>
                  ))}
                </select>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <button
                  onClick={handleSaveQuote}
                  className="flex-1 bg-gradient-to-r from-primary-600 to-accent-400 hover:from-primary-700 hover:to-accent-500 text-white font-medium py-3 rounded-lg transition"
                >
                  {editingQuoteId ? 'Update Quote' : 'Save Quote'}
                </button>
                <button
                  onClick={() => {
                    setShowForm(false)
                    resetForm()
                  }}
                  className="flex-1 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 font-medium py-3 rounded-lg transition"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Copy Feedback Toast */}
      {copyFeedback && (
        <div className="fixed bottom-6 right-6 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg">
          ✓ Quote copied to clipboard
        </div>
      )}

      {/* Floating Add Quote Button */}
      {showDetailModal && (
        <button
          onClick={() => openAddQuoteForm(selectedBook)}
          className="fixed bottom-8 right-8 z-50 bg-[#6b3ba7] hover:bg-[#582f8b] text-white font-medium px-5 py-3 rounded-full shadow-2xl transition-all flex items-center gap-2 border border-purple-300/30 hover:scale-105"
        >
          <span className="text-xl">+</span> Add Quote
        </button>
      )}

      <Footer />
    </div>
  )
}
