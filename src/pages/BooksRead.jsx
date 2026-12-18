import { useState, useMemo } from 'react'
import { Star, Plus, Trash2, X, Edit } from 'lucide-react'
import Footer from '../components/Footer'

export default function BooksRead({ books, quotes, onUpdateBook, onDeleteBook, onAddBook }) {
  const [sortBy, setSortBy] = useState('date')
  const [ratingFilter, setRatingFilter] = useState(0)
  const [showForm, setShowForm] = useState(false)
  const [editingBook, setEditingBook] = useState(null)
  const [selectedBookDetail, setSelectedBookDetail] = useState(null)
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    genre: '',
    mmc: '',
    fmc: '',
    coverImageUrl: '',
    completedDate: '',
    rating: 0,
    status: 'Read'
  })

  const genres = [
    'Fiction', 'Mystery', 'Science Fiction', 'Fantasy', 'Romance',
    'Thriller', 'Historical Fiction', 'Biography', 'Self-Help', 'Poetry',
    'Non-Fiction', 'Adventure', 'Horror', 'Drama', 'Other'
  ]

  const booksRead = useMemo(() => {
    const booksArray = (books || [])
    let filtered = booksArray.filter(b => b.status === 'Read')

    if (ratingFilter > 0) {
      filtered = filtered.filter(b => (b.rating || 0) >= ratingFilter)
    }

    switch (sortBy) {
      case 'date':
        return filtered.sort((a, b) => new Date(b.completion_date || 0) - new Date(a.completion_date || 0))
      case 'rating':
        return filtered.sort((a, b) => (b.rating || 0) - (a.rating || 0))
      case 'author':
        return filtered.sort((a, b) => a.author.localeCompare(b.author))
      default:
        return filtered
    }
  }, [books, sortBy, ratingFilter])

  const handleRatingUpdate = (bookId, rating) => {
    onUpdateBook(bookId, { rating })
  }

  const handleReviewUpdate = (bookId, review) => {
    onUpdateBook(bookId, { review })
  }

  const handleFormChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: name === 'rating' ? parseInt(value) : value
    }))
  }

  const handleFormSubmit = async (e) => {
    console.log('handleFormSubmit called')
    e.preventDefault()
    
    if (formData.title.trim() && formData.author.trim() && formData.genre) {
      console.log('Form validation passed')
      try {
        if (editingBook) {
          console.log('Editing book ID:', editingBook.id, 'with data:', formData)
          await onUpdateBook(editingBook.id, {
            title: formData.title,
            author: formData.author,
            genre: formData.genre,
            coverImageUrl: formData.coverImageUrl,
            completedDate: formData.completedDate,
            rating: formData.rating,
            mmc: formData.mmc,
            fmc: formData.fmc
          })
          console.log('Update completed')
        } else {
          console.log('Adding new book with data:', formData)
          await onAddBook({
            ...formData,
            status: 'Read'
          })
          console.log('Add completed')
        }
      } catch (err) {
        console.error('Error in handleFormSubmit:', err)
        alert('Error: ' + err.message)
        return
      }
      
      // Reset form and state
      setFormData({
        title: '',
        author: '',
        genre: '',
        mmc: '',
        fmc: '',
        coverImageUrl: '',
        completedDate: '',
        rating: 0,
        status: 'Read'
      })
      setEditingBook(null)
      setShowForm(false)
      console.log('Form closed and reset')
    } else {
      alert('Please fill in Title, Author, and Genre')
    }
  }

  const openEditModal = (book) => {
    setEditingBook(book)
    setFormData({
      title: book.title,
      author: book.author,
      genre: book.genre,
      mmc: book.mmc || '',
      fmc: book.fmc || '',
      coverImageUrl: book.cover_url || '',
      completedDate: book.completion_date || '',
      rating: book.rating || 0,
      status: 'Read'
    })
    setShowForm(true)
  }

  return (
    <div className="pt-20 px-8 pb-12 space-y-8">
      {console.log('BooksRead rendering, showForm:', showForm)}
      
      {/* Add Book Form Modal - Overlay */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="glass rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 flex justify-between items-center p-6 border-b border-white/10 bg-white/50 dark:bg-black/50 backdrop-blur">
              <h2 className="text-2xl font-display font-bold">{editingBook ? 'Edit Book' : 'Add Book to Read List'}</h2>
              <button 
                onClick={() => {
                  console.log('Close button clicked')
                  setShowForm(false)
                }} 
                className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleFormSubmit} className="p-6 space-y-5">
              <div className="grid grid-cols-1 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Book Name *</label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleFormChange}
                    placeholder="Enter book title"
                    className="w-full glass rounded px-3 py-2 border border-gray-300 dark:border-white/20 focus:outline-none focus:ring-2 focus:ring-primary-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Author Name *</label>
                  <input
                    type="text"
                    name="author"
                    value={formData.author}
                    onChange={handleFormChange}
                    placeholder="Enter author name"
                    className="w-full glass rounded px-3 py-2 border border-gray-300 dark:border-white/20 focus:outline-none focus:ring-2 focus:ring-primary-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Genre *</label>
                  <select
                    name="genre"
                    value={formData.genre}
                    onChange={handleFormChange}
                    className="w-full bg-gray-800 text-white glass rounded px-3 py-2 border border-gray-700 dark:bg-gray-800 dark:text-white dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-primary-500"
                    required
                  >
                    <option value="" style={{ backgroundColor: '#1f2937', color: 'white' }}>Select a genre</option>
                    {genres.map(g => (
                      <option key={g} value={g} style={{ backgroundColor: '#1f2937', color: 'white' }}>{g}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Main Male Character (MMC)</label>
                  <input
                    type="text"
                    name="mmc"
                    value={formData.mmc}
                    onChange={handleFormChange}
                    placeholder="Character name"
                    className="w-full glass rounded px-3 py-2 border border-gray-300 dark:border-white/20 focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Main Female Character (FMC)</label>
                  <input
                    type="text"
                    name="fmc"
                    value={formData.fmc}
                    onChange={handleFormChange}
                    placeholder="Character name"
                    className="w-full glass rounded px-3 py-2 border border-gray-300 dark:border-white/20 focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Completed Date</label>
                  <input
                    type="date"
                    name="completedDate"
                    value={formData.completedDate}
                    onChange={handleFormChange}
                    className="w-full glass rounded px-3 py-2 border border-gray-300 dark:border-white/20 focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Book Cover URL (Image)</label>
                  <input
                    type="url"
                    name="coverImageUrl"
                    value={formData.coverImageUrl}
                    onChange={handleFormChange}
                    placeholder="https://example.com/cover.jpg"
                    className="w-full glass rounded px-3 py-2 border border-gray-300 dark:border-white/20 focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Your Rating</label>
                  <div className="flex items-center gap-1 pt-2">
                    {[1, 2, 3, 4, 5].map(star => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => {
                          console.log('Rating button clicked:', star)
                          setFormData(prev => ({ ...prev, rating: star }))
                        }}
                        className="transition hover:scale-110"
                      >
                        <Star
                          className={`w-6 h-6 ${
                            star <= formData.rating
                              ? 'fill-yellow-400 text-yellow-400'
                              : 'text-gray-400 dark:text-dark-600'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 bg-gradient-to-r from-primary-600 to-accent-400 hover:from-primary-700 hover:to-accent-500 text-white font-medium py-3 rounded-lg transition"
                >
                  Add Book
                </button>
                <button
                  type="button"
                  onClick={() => {
                    console.log('Cancel button clicked')
                    setShowForm(false)
                  }}
                  className="px-6 bg-gray-200 dark:bg-dark-700 hover:bg-gray-300 dark:hover:bg-dark-600 text-gray-700 dark:text-gray-300 font-medium py-3 rounded-lg transition"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Header and Controls */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <h1 className="text-4xl font-bold text-white drop-shadow-md">
              Books Read
            </h1>
            <p className="text-purple-100 text-sm font-light">
              {booksRead.length} book{booksRead.length !== 1 ? 's' : ''} completed
            </p>
          </div>
          <button
            onClick={() => {
              console.log('Add Book button clicked, current showForm:', showForm)
              setShowForm(true)
              console.log('setShowForm(true) called')
            }}
            className="bg-slate-900/80 hover:bg-slate-900 text-white font-medium px-5 py-2.5 rounded-full shadow-lg border border-white/20 flex items-center gap-2 transition"
          >
            <Plus className="w-5 h-5" />
            Add Book
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-slate-900/60 text-white placeholder-slate-300 border border-white/20 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400 text-sm"
            style={{ backgroundColor: '#1f2937', color: 'white' }}
          >
            <option value="date" style={{ backgroundColor: '#1f2937', color: 'white' }}>Sort by: Completion Date</option>
            <option value="rating" style={{ backgroundColor: '#1f2937', color: 'white' }}>Sort by: Rating</option>
            <option value="author" style={{ backgroundColor: '#1f2937', color: 'white' }}>Sort by: Author</option>
          </select>

          <select
            value={ratingFilter}
            onChange={(e) => setRatingFilter(Number(e.target.value))}
            className="bg-slate-900/60 text-white placeholder-slate-300 border border-white/20 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400 text-sm"
            style={{ backgroundColor: '#1f2937', color: 'white' }}
          >
            <option value={0} style={{ backgroundColor: '#1f2937', color: 'white' }}>All Ratings</option>
            <option value={3} style={{ backgroundColor: '#1f2937', color: 'white' }}>3+ Stars</option>
            <option value={4} style={{ backgroundColor: '#1f2937', color: 'white' }}>4+ Stars</option>
            <option value={5} style={{ backgroundColor: '#1f2937', color: 'white' }}>5 Stars</option>
          </select>
        </div>
      </div>

      {booksRead.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.isArray(booksRead) && booksRead.map(book => {
            const bookQuotes = Array.isArray(quotes) ? quotes.filter(q => q.book_id === book.id) : []
            return (
              <div key={book.id} className="glass rounded-xl overflow-hidden flex flex-col hover:shadow-lg transition cursor-pointer" onClick={() => setSelectedBookDetail(book)}>
                {/* Book Cover Image - Full height display */}
                {book.cover_url ? (
                  <div className="h-80 bg-slate-100 dark:bg-slate-800 overflow-hidden flex-shrink-0 flex items-center justify-center">
                    <img
                      src={book.cover_url}
                      alt={book.title}
                      className="h-full w-full object-contain"
                      onError={(e) => {
                        e.target.style.display = 'none'
                      }}
                    />
                  </div>
                ) : (
                  <div className="h-80 bg-gradient-to-br from-primary-200 to-accent-200 dark:from-primary-900 dark:to-accent-900 flex items-center justify-center flex-shrink-0">
                    <span className="text-gray-400 dark:text-gray-600">No Cover</span>
                  </div>
                )}

                {/* Card Content */}
                <div className="p-6 space-y-3 flex flex-col flex-1">
                  {/* Title - Large */}
                  <div>
                    <h3 className="font-display font-bold text-2xl line-clamp-2 text-primary-900 dark:text-primary-100">
                      {book.title}
                    </h3>
                    <p className="text-base font-semibold text-gray-800 dark:text-gray-100 mt-1">{book.author}</p>
                  </div>

                  {/* MMC & FMC */}
                  {(book.mmc || book.fmc) && (
                    <div className="text-sm font-semibold text-gray-900 dark:text-gray-100 space-y-1">
                      {book.mmc && <p>MMC: {book.mmc}</p>}
                      {book.fmc && <p>FMC: {book.fmc}</p>}
                    </div>
                  )}

                  {/* Rating */}
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map(star => (
                      <button
                        key={star}
                        onClick={(e) => {
                          e.stopPropagation()
                          handleRatingUpdate(book.id, star)
                        }}
                        className="transition hover:scale-110"
                      >
                        <Star
                          className={`w-5 h-5 ${
                            star <= (book.rating || 0)
                              ? 'fill-yellow-400 text-yellow-400'
                              : 'text-gray-400 dark:text-dark-600'
                          }`}
                        />
                      </button>
                    ))}
                  </div>

                  {/* Completion Date */}
                  {book.completion_date && (
                    <p className="text-xs font-medium text-gray-700 dark:text-gray-300">
                      Finished: {new Date(book.completion_date).toLocaleDateString()}
                    </p>
                  )}

                  {/* Edit & Delete Buttons */}
                  <div className="flex gap-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        openEditModal(book)
                      }}
                      className="flex-1 flex items-center justify-center gap-1 bg-blue-100 dark:bg-blue-900/20 hover:bg-blue-200 dark:hover:bg-blue-900/40 text-blue-700 dark:text-blue-300 py-2 rounded-lg text-sm font-medium transition"
                    >
                      <Edit className="w-4 h-4" />
                      Edit
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        onDeleteBook(book.id)
                      }}
                      className="flex-1 flex items-center justify-center gap-1 bg-red-100 dark:bg-red-900/20 hover:bg-red-200 dark:hover:bg-red-900/40 text-red-700 dark:text-red-300 py-2 rounded-lg text-sm font-medium transition mt-auto"
                    >
                      <Trash2 className="w-4 h-4" />
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      ) : (
        <div className="glass rounded-xl p-12 text-center space-y-4">
          <p className="text-lg text-gray-600 dark:text-gray-400">No books completed yet</p>
          <p className="text-sm text-gray-500 dark:text-gray-500">Click "Add Book" to start tracking your reads</p>
        </div>
      )}

      {/* Book Detail Modal */}
      {selectedBookDetail && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="glass rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 flex justify-between items-center p-6 border-b border-white/10 bg-white/50 dark:bg-black/50 backdrop-blur">
              <h2 className="text-2xl font-display font-bold line-clamp-1">{selectedBookDetail.title}</h2>
              <button
                onClick={() => setSelectedBookDetail(null)}
                className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Cover Image */}
              {selectedBookDetail.cover_url && (
                <div className="h-96 bg-slate-100 dark:bg-slate-800 rounded-lg overflow-hidden flex items-center justify-center">
                  <img
                    src={selectedBookDetail.cover_url}
                    alt={selectedBookDetail.title}
                    className="h-full w-full object-contain"
                  />
                </div>
              )}

              {/* Book Details */}
              <div className="space-y-3">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Author</p>
                  <p className="text-lg text-primary-900 dark:text-primary-100">{selectedBookDetail.author}</p>
                </div>

                {selectedBookDetail.genre && (
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Genre</p>
                    <p className="text-lg text-primary-900 dark:text-primary-100">{selectedBookDetail.genre}</p>
                  </div>
                )}

                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Characters</p>
                  <div className="text-primary-900 dark:text-primary-100 space-y-1">
                    <p>MMC: {selectedBookDetail.mmc || 'N/A'}</p>
                    <p>FMC: {selectedBookDetail.fmc || 'N/A'}</p>
                  </div>
                </div>

                {selectedBookDetail.rating > 0 && (
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Your Rating</p>
                    <div className="flex items-center gap-1 mt-1">
                      {[1, 2, 3, 4, 5].map(star => (
                        <Star
                          key={star}
                          className={`w-5 h-5 ${
                            star <= selectedBookDetail.rating
                              ? 'fill-yellow-400 text-yellow-400'
                              : 'text-gray-400 dark:text-dark-600'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {selectedBookDetail.completion_date && (
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Finished</p>
                    <p className="text-lg text-primary-900 dark:text-primary-100">
                      {new Date(selectedBookDetail.completion_date).toLocaleDateString()}
                    </p>
                  </div>
                )}
              </div>

              {/* Review */}
              {selectedBookDetail.review ? (
                <div className="border-t border-gray-200 dark:border-white/10 pt-6">
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-3">Your Review</p>
                  <textarea
                    value={selectedBookDetail.review}
                    onChange={(e) => {
                      setSelectedBookDetail({ ...selectedBookDetail, review: e.target.value })
                    }}
                    onBlur={(e) => {
                      if (e.target.value !== (books.find(b => b.id === selectedBookDetail.id)?.review || '')) {
                        handleReviewUpdate(selectedBookDetail.id, e.target.value)
                      }
                    }}
                    className="w-full glass rounded p-4 text-sm border border-gray-300 dark:border-white/20 focus:outline-none focus:ring-2 focus:ring-primary-500"
                    rows="6"
                  />
                </div>
              ) : (
                <div className="border-t border-gray-200 dark:border-white/10 pt-6">
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-3">Your Review</p>
                  <p className="text-gray-500 dark:text-gray-400 italic">No review added yet.</p>
                </div>
              )}

              {/* Close Button */}
              <button
                onClick={() => setSelectedBookDetail(null)}
                className="w-full bg-primary-600 hover:bg-primary-700 dark:bg-primary-700 dark:hover:bg-primary-600 text-white font-medium py-3 rounded-lg transition"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  )
}
