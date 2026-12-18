import { useState, useMemo } from 'react'
import { Plus, ArrowRight, Heart, Trash2, X, Star } from 'lucide-react'
import Footer from '../components/Footer'
import BookForm from '../components/BookForm'

const priorityColors = {
  'High': 'bg-red-100 dark:bg-red-900/20 text-red-700 dark:text-red-300 border-red-300 dark:border-red-700',
  'Medium': 'bg-yellow-100 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-300 border-yellow-300 dark:border-yellow-700',
  'Low': 'bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-300 border-green-300 dark:border-green-700',
}

export default function BooksToRead({ books, onAddBook, onUpdateBook, onDeleteBook }) {
  const [showBookForm, setShowBookForm] = useState(false)
  const [filterPriority, setFilterPriority] = useState('All')
  const [completionModalBook, setCompletionModalBook] = useState(null)
  const [completionData, setCompletionData] = useState({
    completionDate: new Date().toISOString().split('T')[0],
    rating: 0,
    mmc: '',
    fmc: '',
    review: ''
  })

  const booksToRead = useMemo(() => {
    const booksArray = (books || [])
    let filtered = booksArray.filter(b => b.status === 'Want to Read')
    
    if (filterPriority !== 'All') {
      filtered = filtered.filter(b => (b.priority || 'Medium') === filterPriority)
    }

    return filtered.sort((a, b) => {
      const priorityOrder = { 'High': 0, 'Medium': 1, 'Low': 2 }
      return priorityOrder[a.priority || 'Medium'] - priorityOrder[b.priority || 'Medium']
    })
  }, [books, filterPriority])

  const handleStartReading = (bookId) => {
    onUpdateBook(bookId, { 
      status: 'Currently Reading',
      readingProgress: 0
    })
  }

  const handleMoveToRead = (book) => {
    setCompletionModalBook(book)
    setCompletionData({
      completionDate: new Date().toISOString().split('T')[0],
      rating: 0,
      mmc: book.mmc || '',
      fmc: book.fmc || '',
      review: ''
    })
  }

  const handleCompleteBook = async () => {
    if (!completionModalBook) return

    console.log('Moving book to Read:', completionModalBook.id, completionData)
    await onUpdateBook(completionModalBook.id, {
      status: 'Read',
      completedDate: completionData.completionDate,
      rating: completionData.rating,
      mmc: completionData.mmc,
      fmc: completionData.fmc,
      review: completionData.review
    })

    setCompletionModalBook(null)
    setCompletionData({
      completionDate: new Date().toISOString().split('T')[0],
      rating: 0,
      mmc: '',
      fmc: '',
      review: ''
    })
  }

  return (
    <div className="pt-24 px-8 pb-12 max-w-7xl mx-auto space-y-8">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <h1 className="text-4xl font-bold text-white drop-shadow-md">
              Reading Wishlist
            </h1>
            <p className="text-purple-100 text-sm font-light">
              {booksToRead.length} book{booksToRead.length !== 1 ? 's' : ''} waiting to be discovered
            </p>
          </div>
          <button
            onClick={() => setShowBookForm(true)}
            className="bg-slate-900/80 hover:bg-slate-900 text-white font-medium px-5 py-2.5 rounded-full shadow-lg border border-white/20 flex items-center gap-2 transition"
          >
            <Plus className="w-5 h-5" />
            Add Book
          </button>
        </div>

        <div className="bg-slate-900/40 backdrop-blur-md border border-white/10 rounded-2xl p-2 text-white flex gap-2">
          {['All', 'High', 'Medium', 'Low'].map(priority => (
            <button
              key={priority}
              onClick={() => setFilterPriority(priority)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                filterPriority === priority
                  ? 'bg-white/20 text-white font-medium'
                  : 'text-white/70 hover:text-white hover:bg-white/10'
              }`}
            >
              {priority === 'All' ? 'All' : `${priority} Priority`}
            </button>
          ))}
        </div>
      </div>

      {booksToRead.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.isArray(booksToRead) && booksToRead.map(book => (
            <div key={book.id} className="glass rounded-xl overflow-hidden hover:glass-hover transition flex flex-col">
              {book.cover_url && (
                <div className="h-48 bg-gray-200 dark:bg-dark-700 overflow-hidden">
                  <img
                    src={book.cover_url}
                    alt={book.title}
                    className="w-full h-full object-cover"
                    onError={(e) => e.target.style.display = 'none'}
                  />
                </div>
              )}

              <div className="p-6 flex-1 flex flex-col space-y-4">
                <div className="flex items-start justify-between gap-2">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold border ${priorityColors[book.priority || 'Medium']}`}>
                    {book.priority || 'Medium'} Priority
                  </span>
                  <Heart className="w-5 h-5 text-red-500 fill-red-500" />
                </div>

                <div>
                  <h3 className="font-display font-bold text-xl line-clamp-2 text-primary-900 dark:text-primary-100">
                    {book.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{book.author}</p>
                </div>

                <div className="flex flex-wrap gap-2">
                  <span className="text-xs px-3 py-1 rounded-full bg-gray-100 dark:bg-dark-700 text-gray-700 dark:text-gray-300">
                    {book.genre}
                  </span>
                </div>

                {book.targetReadingDate && (
                  <div className="pt-2 border-t border-gray-200 dark:border-white/10">
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      Target: {new Date(book.targetReadingDate).toLocaleDateString()}
                    </p>
                  </div>
                )}

                <div className="flex gap-2 pt-4 mt-auto border-t border-gray-200 dark:border-white/10">
                  <button
                    onClick={() => handleMoveToRead(book)}
                    className="flex-1 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white font-medium py-2 rounded-lg flex items-center justify-center gap-2 transition"
                  >
                    <ArrowRight className="w-4 h-4" />
                    Move to Read
                  </button>
                  <button
                    onClick={() => onDeleteBook(book.id)}
                    className="px-3 bg-red-100 dark:bg-red-900/20 hover:bg-red-200 dark:hover:bg-red-900/40 text-red-700 dark:text-red-300 rounded-lg transition"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="glass rounded-xl p-12 text-center space-y-4">
          <Heart className="w-12 h-12 text-red-500 mx-auto opacity-50" />
          <p className="text-lg text-gray-600 dark:text-gray-400">Your wishlist is empty</p>
          <button
            onClick={() => setShowBookForm(true)}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-primary-600 to-accent-400 hover:from-primary-700 hover:to-accent-500 text-white font-medium py-2 px-4 rounded-lg transition"
          >
            <Plus className="w-4 h-4" />
            Add Your First Book
          </button>
        </div>
      )}

      {showBookForm && (
        <BookForm
          initialStatus="Want to Read"
          onSubmit={onAddBook}
          onClose={() => setShowBookForm(false)}
        />
      )}

      {/* Completion Modal */}
      {completionModalBook && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="glass rounded-xl shadow-2xl max-w-xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 flex justify-between items-center p-6 border-b border-white/10 bg-white/50 dark:bg-black/50 backdrop-blur">
              <h2 className="text-2xl font-display font-bold">Mark as Completed</h2>
              <button
                onClick={() => setCompletionModalBook(null)}
                className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              <div>
                <h3 className="font-bold text-lg text-primary-900 dark:text-primary-100 mb-2">{completionModalBook.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">by {completionModalBook.author}</p>
              </div>

              {/* Completion Date */}
              <div>
                <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Completion Date</label>
                <input
                  type="date"
                  value={completionData.completionDate}
                  onChange={(e) => setCompletionData({ ...completionData, completionDate: e.target.value })}
                  className="w-full bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 glass rounded px-3 py-2 border border-gray-300 dark:border-white/20 focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>

              {/* Rating */}
              <div>
                <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Your Rating</label>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map(star => (
                    <button
                      key={star}
                      onClick={() => setCompletionData({ ...completionData, rating: star })}
                      className="transition hover:scale-110"
                    >
                      <Star
                        className={`w-6 h-6 ${
                          star <= completionData.rating
                            ? 'fill-yellow-400 text-yellow-400'
                            : 'text-gray-400 dark:text-gray-600'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* MMC */}
              <div>
                <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Main Male Character (MMC)</label>
                <input
                  type="text"
                  value={completionData.mmc}
                  onChange={(e) => setCompletionData({ ...completionData, mmc: e.target.value })}
                  placeholder="Character name (optional)"
                  className="w-full bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 glass rounded px-3 py-2 border border-gray-300 dark:border-white/20 focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>

              {/* FMC */}
              <div>
                <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Main Female Character (FMC)</label>
                <input
                  type="text"
                  value={completionData.fmc}
                  onChange={(e) => setCompletionData({ ...completionData, fmc: e.target.value })}
                  placeholder="Character name (optional)"
                  className="w-full bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 glass rounded px-3 py-2 border border-gray-300 dark:border-white/20 focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>

              {/* Review */}
              <div>
                <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Review / Notes</label>
                <textarea
                  value={completionData.review}
                  onChange={(e) => setCompletionData({ ...completionData, review: e.target.value })}
                  placeholder="What did you think about this book? (optional)"
                  className="w-full bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 glass rounded px-3 py-2 border border-gray-300 dark:border-white/20 focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none"
                  rows="4"
                />
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <button
                  onClick={handleCompleteBook}
                  className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-medium py-3 rounded-lg transition"
                >
                  Mark as Read
                </button>
                <button
                  onClick={() => setCompletionModalBook(null)}
                  className="flex-1 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 font-medium py-3 rounded-lg transition"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  )
}
