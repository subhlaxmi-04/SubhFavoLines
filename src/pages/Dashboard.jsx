import { useState, useMemo } from 'react'
import { Plus, Sparkles } from 'lucide-react'
import BookForm from '../components/BookForm'
import BookCard from '../components/BookCard'
import QuoteForm from '../components/QuoteForm'
import StatCard from '../components/StatCard'

export default function Dashboard({ books, quotes, onAddBook, onUpdateBook, onDeleteBook, onAddQuote }) {
  const [showBookForm, setShowBookForm] = useState(false)
  const [showQuoteForm, setShowQuoteForm] = useState(false)
  const [selectedBookForQuote, setSelectedBookForQuote] = useState(null)
  const [filterStatus, setFilterStatus] = useState('All')
  const [filterGenre, setFilterGenre] = useState('All')

  // Get unique genres
  const genres = useMemo(() => {
    const genreSet = new Set(books.map(b => b.genre))
    return Array.from(genreSet).sort()
  }, [books])

  // Filter books
  const filteredBooks = useMemo(() => {
    return books.filter(book => {
      const statusMatch = filterStatus === 'All' || book.status === filterStatus
      const genreMatch = filterGenre === 'All' || book.genre === filterGenre
      return statusMatch && genreMatch
    })
  }, [books, filterStatus, filterGenre])

  // Get random quote of the day
  const randomQuote = useMemo(() => {
    if (quotes.length === 0) return null
    const today = new Date().toDateString()
    const seed = today.split('').reduce((a, b) => a + b.charCodeAt(0), 0)
    return quotes[seed % quotes.length]
  }, [quotes])

  const booksRead = books.filter(b => b.status === 'Read').length
  const totalQuotes = quotes.length

  const handleAddQuote = (book) => {
    setSelectedBookForQuote(book)
    setShowQuoteForm(true)
  }

  const handleSubmitQuote = (quoteData) => {
    onAddQuote({
      ...quoteData,
      bookId: parseInt(quoteData.bookId)
    })
    setShowQuoteForm(false)
    setSelectedBookForQuote(null)
  }

  return (
    <div className="relative min-h-screen w-full">
      {/* Fixed Background Layer */}
      <div
        className="fixed inset-0 z-0 pointer-events-none bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1507842217343-583bb7270b66?q=80&w=2000&auto=format&fit=crop')"
        }}
      >
        {/* Dark Backdrop Overlay */}
        <div className="absolute inset-0 bg-slate-950/70 backdrop-blur-xs" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 space-y-6 p-6">
        {/* Header with Stats */}
        <div>
          <h2 className="text-3xl font-bold mb-6 text-white">Your Bookshelf</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <StatCard label="Books Read" value={booksRead} icon="📚" />
            <StatCard label="Quotes Saved" value={totalQuotes} icon="✨" />
          </div>
        </div>

        {/* Random Quote of the Day */}
        {randomQuote && (
          <div className="bg-slate-900/80 backdrop-blur-md border border-white/10 rounded-2xl p-6 text-white shadow-xl">
            <div className="flex items-start gap-3">
              <Sparkles className="w-6 h-6 text-amber-400 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-white mb-2">Quote of the Day</h3>
                <p className="italic text-gray-200 mb-2">"{randomQuote.text}"</p>
                {books.find(b => b.id === randomQuote.bookId) && (
                  <p className="text-sm text-gray-300">
                    — {books.find(b => b.id === randomQuote.bookId).title}
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Add Book Button */}
        <div>
          <button
            onClick={() => setShowBookForm(true)}
            className="inline-flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white font-medium py-2 px-4 rounded-lg transition"
          >
            <Plus className="w-5 h-5" />
            Add Book
          </button>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-4">
          <div>
            <label className="block text-sm font-medium mb-2 text-white">Status</label>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-3 py-2 border border-white/20 rounded-lg bg-slate-800/80 text-white focus:outline-none focus:ring-2 focus:ring-amber-400"
              style={{
                backgroundColor: '#1f2937',
                color: 'white'
              }}
            >
              <option style={{ backgroundColor: '#1f2937', color: 'white' }}>All</option>
              <option style={{ backgroundColor: '#1f2937', color: 'white' }}>Want to Read</option>
              <option style={{ backgroundColor: '#1f2937', color: 'white' }}>Currently Reading</option>
              <option style={{ backgroundColor: '#1f2937', color: 'white' }}>Read</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2 text-white">Genre</label>
            <select
              value={filterGenre}
              onChange={(e) => setFilterGenre(e.target.value)}
              className="px-3 py-2 border border-white/20 rounded-lg bg-slate-800/80 text-white focus:outline-none focus:ring-2 focus:ring-amber-400"
              style={{
                backgroundColor: '#1f2937',
                color: 'white'
              }}
            >
              <option style={{ backgroundColor: '#1f2937', color: 'white' }}>All</option>
              {genres.map(genre => (
                <option key={genre} value={genre} style={{ backgroundColor: '#1f2937', color: 'white' }}>
                  {genre}
                </option>
              ))}
            </select>
          </div>

          {(filterStatus !== 'All' || filterGenre !== 'All') && (
            <button
              onClick={() => {
                setFilterStatus('All')
                setFilterGenre('All')
              }}
              className="px-3 py-2 text-sm text-amber-400 hover:text-amber-300 font-medium"
            >
              Clear Filters
            </button>
          )}
        </div>

        {/* Books Grid */}
        {filteredBooks.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredBooks.map(book => (
              <BookCard
                key={book.id}
                book={book}
                onDelete={onDeleteBook}
                onAddQuote={handleAddQuote}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-300 mb-4">
              {books.length === 0
                ? 'No books yet. Start by adding your first book!'
                : 'No books match your filters.'}
            </p>
            {books.length === 0 && (
              <button
                onClick={() => setShowBookForm(true)}
                className="inline-flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white font-medium py-2 px-4 rounded-lg transition"
              >
                <Plus className="w-5 h-5" />
                Add Your First Book
              </button>
            )}
          </div>
        )}

        {/* Forms */}
        {showBookForm && (
          <BookForm
            onSubmit={onAddBook}
            onClose={() => setShowBookForm(false)}
          />
        )}

        {showQuoteForm && (
          <QuoteForm
            books={books}
            selectedBook={selectedBookForQuote}
            onSubmit={handleSubmitQuote}
            onClose={() => {
              setShowQuoteForm(false)
              setSelectedBookForQuote(null)
            }}
          />
        )}
      </div>
    </div>
  )
}
