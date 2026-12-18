import { useState, useMemo } from 'react'
import { X } from 'lucide-react'
import Footer from '../components/Footer'

export default function Authors({ books, quotes }) {
  const [selectedAuthor, setSelectedAuthor] = useState(null)

  // Array guard rails
  const safeBooks = Array.isArray(books) ? books : []
  const safeQuotes = Array.isArray(quotes) ? quotes : []

  // Group books by author
  const authorGroups = useMemo(() => {
    const groups = {}
    safeBooks.forEach(book => {
      const author = book.author || 'Unknown Author'
      if (!groups[author]) {
        groups[author] = []
      }
      groups[author].push(book)
    })
    return Object.entries(groups).map(([author, authorBooks]) => ({
      author,
      books: authorBooks,
      totalBooks: authorBooks.length,
      booksRead: authorBooks.filter(b => b.status === 'Read').length
    }))
  }, [safeBooks])

  const getAuthorQuotes = (author) => {
    return safeQuotes.filter(q => {
      const book = safeBooks.find(b => b.id === q.book_id)
      return book && book.author === author
    })
  }

  return (
    <div className="pt-24 px-8 pb-12 max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-white drop-shadow-md">
          Authors Collection
        </h1>
        <p className="text-purple-100 text-sm font-light mt-1">
          Explore books grouped by your favorite authors
        </p>
      </div>

      {/* Authors Grid */}
      {authorGroups.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          {authorGroups.map((group, idx) => (
            <div
              key={idx}
              className="bg-[#dfc8e4] text-slate-900 rounded-2xl p-6 shadow-lg border border-purple-200/50 flex flex-col justify-between items-center text-center hover:shadow-xl transition"
            >
              {/* Author Name */}
              <h2 className="text-xl font-bold text-slate-900 mb-4">
                {group.author}
              </h2>

              {/* Stats */}
              <div className="space-y-2 mb-6">
                <p className="text-purple-900/90 text-sm font-medium">
                  {group.totalBooks} book{group.totalBooks !== 1 ? 's' : ''}
                </p>
                <p className="text-purple-900/90 text-xs font-medium">
                  {group.booksRead} read
                </p>
              </div>

              {/* View Books Button */}
              <button
                onClick={() => setSelectedAuthor(group)}
                className="mt-6 bg-[#6b3ba7] hover:bg-[#582f8b] text-white font-medium px-4 py-2 rounded-xl text-sm transition-all shadow-md"
              >
                View Books
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-slate-900/40 backdrop-blur-md border border-white/10 rounded-2xl p-12 text-center">
          <p className="text-white text-lg">No authors found. Add some books to get started!</p>
        </div>
      )}

      {/* Author Detail Modal */}
      {selectedAuthor && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 overflow-y-auto">
          <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto my-8">
            {/* Modal Header */}
            <div className="sticky top-0 flex justify-between items-center p-6 border-b border-gray-200 bg-white rounded-t-2xl">
              <div>
                <h2 className="text-3xl font-bold text-slate-900">{selectedAuthor.author}</h2>
                <p className="text-gray-600 text-sm mt-1">
                  {selectedAuthor.totalBooks} book{selectedAuthor.totalBooks !== 1 ? 's' : ''} • {selectedAuthor.booksRead} read
                </p>
              </div>
              <button
                onClick={() => setSelectedAuthor(null)}
                className="text-gray-600 hover:text-gray-900 transition p-2"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Books Grid */}
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {selectedAuthor.books.map(book => {
                  const bookQuotes = getAuthorQuotes(selectedAuthor.author).filter(q => q.book_id === book.id)
                  return (
                    <div key={book.id} className="bg-slate-100 rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition">
                      {/* Book Cover */}
                      {book.cover_url ? (
                        <div className="h-48 bg-gray-300 overflow-hidden">
                          <img
                            src={book.cover_url}
                            alt={book.title}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              e.target.style.display = 'none'
                            }}
                          />
                        </div>
                      ) : (
                        <div className="h-48 bg-gradient-to-br from-amber-200 to-slate-300 flex items-center justify-center">
                          <span className="text-gray-500 text-sm">No Cover</span>
                        </div>
                      )}

                      {/* Book Info */}
                      <div className="p-4 space-y-3">
                        <h3 className="font-bold text-lg line-clamp-2 text-slate-900">
                          {book.title}
                        </h3>

                        {/* Status & Rating */}
                        <div className="flex items-center justify-between text-sm">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            book.status === 'Read'
                              ? 'bg-green-100 text-green-700'
                              : book.status === 'Currently Reading'
                              ? 'bg-blue-100 text-blue-700'
                              : 'bg-yellow-100 text-yellow-700'
                          }`}>
                            {book.status}
                          </span>
                          {book.rating > 0 && (
                            <span className="text-yellow-500 font-semibold">⭐ {book.rating}</span>
                          )}
                        </div>

                        {/* Quotes Badge */}
                        {bookQuotes.length > 0 && (
                          <p className="text-xs text-gray-600 italic">
                            {bookQuotes.length} quote{bookQuotes.length !== 1 ? 's' : ''} saved
                          </p>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  )
}
