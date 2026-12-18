import { useState, useMemo } from 'react'
import { Plus, Search } from 'lucide-react'
import QuoteForm from '../components/QuoteForm'
import QuoteCard from '../components/QuoteCard'

export default function QuoteLibrary({ books, quotes, onAddQuote, onUpdateQuote, onDeleteQuote }) {
  const [showQuoteForm, setShowQuoteForm] = useState(false)
  const [selectedQuote, setSelectedQuote] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [filterTag, setFilterTag] = useState('')
  const [filterBook, setFilterBook] = useState('')

  // Get unique tags
  const allTags = useMemo(() => {
    const tagsSet = new Set()
    quotes.forEach(q => {
      (q.tags || []).forEach(tag => tagsSet.add(tag))
    })
    return Array.from(tagsSet).sort()
  }, [quotes])

  // Filter quotes
  const filteredQuotes = useMemo(() => {
    return quotes.filter(quote => {
      const searchLower = searchQuery.toLowerCase()
      const textMatch = quote.text.toLowerCase().includes(searchLower)
      const notesMatch = (quote.notes || '').toLowerCase().includes(searchLower)
      const bookMatch = !filterBook || quote.bookId === parseInt(filterBook)
      const tagMatch = !filterTag || (quote.tags || []).includes(filterTag)

      // Get book for author/title search
      const book = books.find(b => b.id === quote.bookId)
      const authorMatch = book && book.author.toLowerCase().includes(searchLower)
      const titleMatch = book && book.title.toLowerCase().includes(searchLower)

      return (textMatch || notesMatch || authorMatch || titleMatch) && bookMatch && tagMatch
    })
  }, [quotes, books, searchQuery, filterBook, filterTag])

  const handleAddQuote = () => {
    setSelectedQuote(null)
    setShowQuoteForm(true)
  }

  const handleEditQuote = (quote) => {
    setSelectedQuote(quote)
    setShowQuoteForm(true)
  }

  const handleSubmitQuote = (quoteData) => {
    if (selectedQuote) {
      onUpdateQuote(selectedQuote.id, {
        ...quoteData,
        bookId: parseInt(quoteData.bookId)
      })
    } else {
      onAddQuote({
        ...quoteData,
        bookId: parseInt(quoteData.bookId)
      })
    }
    setShowQuoteForm(false)
    setSelectedQuote(null)
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold mb-2">Quote Library</h2>
        <p className="text-gray-600 dark:text-gray-400">
          {quotes.length} quote{quotes.length !== 1 ? 's' : ''} saved
        </p>
      </div>

      {/* Add Quote Button */}
      <div>
        <button
          onClick={handleAddQuote}
          className="inline-flex items-center gap-2 bg-primary-600 dark:bg-primary-700 hover:bg-primary-700 dark:hover:bg-primary-600 text-white font-medium py-2 px-4 rounded-lg transition"
        >
          <Plus className="w-5 h-5" />
          Add Quote
        </button>
      </div>

      {/* Search and Filters */}
      <div className="space-y-4">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400 pointer-events-none" />
          <input
            type="text"
            placeholder="Search by quote text, notes, author, or book title..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-4">
          <div>
            <label className="block text-sm font-medium mb-2">Filter by Book</label>
            <select
              value={filterBook}
              onChange={(e) => setFilterBook(e.target.value)}
              className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="">All Books</option>
              {books.map(book => (
                <option key={book.id} value={book.id}>
                  {book.title}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Filter by Tag</label>
            <select
              value={filterTag}
              onChange={(e) => setFilterTag(e.target.value)}
              className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="">All Tags</option>
              {allTags.map(tag => (
                <option key={tag} value={tag}>
                  {tag}
                </option>
              ))}
            </select>
          </div>

          {(searchQuery || filterBook || filterTag) && (
            <button
              onClick={() => {
                setSearchQuery('')
                setFilterBook('')
                setFilterTag('')
              }}
              className="px-3 py-2 text-sm text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-medium self-end"
            >
              Clear All
            </button>
          )}
        </div>
      </div>

      {/* Quotes List */}
      {filteredQuotes.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredQuotes.map(quote => {
            const book = books.find(b => b.id === quote.bookId)
            return (
              <QuoteCard
                key={quote.id}
                quote={quote}
                book={book}
                onDelete={onDeleteQuote}
                onEdit={handleEditQuote}
              />
            )
          })}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            {quotes.length === 0
              ? 'No quotes yet. Start adding your favorite quotes!'
              : 'No quotes match your search or filters.'}
          </p>
          <button
            onClick={handleAddQuote}
            className="inline-flex items-center gap-2 bg-primary-600 dark:bg-primary-700 hover:bg-primary-700 dark:hover:bg-primary-600 text-white font-medium py-2 px-4 rounded-lg transition"
          >
            <Plus className="w-5 h-5" />
            Add Your First Quote
          </button>
        </div>
      )}

      {/* Quote Form */}
      {showQuoteForm && (
        <QuoteForm
          books={books}
          quote={selectedQuote}
          onSubmit={handleSubmitQuote}
          onClose={() => {
            setShowQuoteForm(false)
            setSelectedQuote(null)
          }}
        />
      )}
    </div>
  )
}
