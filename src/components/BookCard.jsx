import { Trash2, Quote } from 'lucide-react'

export default function BookCard({ book, onDelete, onAddQuote }) {
  const statusColors = {
    'Read': 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-100',
    'Currently Reading': 'bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-100',
    'Want to Read': 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-100'
  }

  return (
    <div className="bg-slate-900/80 backdrop-blur-md border border-white/10 rounded-2xl shadow-xl overflow-hidden hover:bg-slate-900/90 transition">
      {/* Book Cover */}
      {book.coverImageUrl && (
        <div className="h-48 bg-gray-700 overflow-hidden">
          <img
            src={book.coverImageUrl}
            alt={book.title}
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.style.display = 'none'
            }}
          />
        </div>
      )}
      {!book.coverImageUrl && (
        <div className="h-48 bg-gradient-to-br from-amber-700 to-slate-900 flex items-center justify-center">
          <Quote className="w-12 h-12 text-white opacity-50" />
        </div>
      )}

      {/* Book Info */}
      <div className="p-4 space-y-3">
        <div>
          <h3 className="font-bold text-lg line-clamp-2 text-white">{book.title}</h3>
          <p className="text-sm text-gray-300">{book.author}</p>
        </div>

        <div className="flex flex-wrap gap-2">
          <span className="text-xs px-2 py-1 rounded-full bg-slate-800/80 text-gray-200 border border-white/10">
            {book.genre}
          </span>
          <span className={`text-xs px-2 py-1 rounded-full font-medium border ${
            book.status === 'Read'
              ? 'bg-green-900/80 text-green-200 border-green-700/50'
              : book.status === 'Currently Reading'
              ? 'bg-blue-900/80 text-blue-200 border-blue-700/50'
              : 'bg-amber-900/80 text-amber-200 border-amber-700/50'
          }`}>
            {book.status}
          </span>
        </div>

        {/* Actions */}
        <div className="flex gap-2 pt-2">
          <button
            onClick={() => onAddQuote(book)}
            className="flex-1 flex items-center justify-center gap-2 bg-amber-600 hover:bg-amber-700 text-white py-2 rounded-lg text-sm font-medium transition"
          >
            <Quote className="w-4 h-4" />
            Add Quote
          </button>
          <button
            onClick={() => onDelete(book.id)}
            className="px-3 py-2 bg-red-900/80 hover:bg-red-800 text-red-200 rounded-lg transition border border-red-700/50"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  )
}
