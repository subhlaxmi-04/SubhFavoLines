import { Trash2, Edit2, MessageCircle, Image } from 'lucide-react'

export default function QuoteCard({ quote, book, onDelete, onEdit, onExport }) {
  return (
    <div className="glass rounded-xl p-6 border-l-4 border-accent-400 space-y-4">
      <p className="text-xl italic text-primary-900 dark:text-primary-100 font-serif leading-relaxed">
        "{quote.quote_text}"
      </p>

      <div className="space-y-1">
        {book && (
          <p className="text-sm text-primary-600 dark:text-accent-400 font-medium">
            📚 {book.title} by {book.author}
          </p>
        )}
        {quote.page_number && (
          <p className="text-xs text-gray-600 dark:text-gray-400">
            {quote.page_number}
          </p>
        )}
      </div>

      {quote.tags && quote.tags.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {quote.tags.map((tag, idx) => (
            <span key={idx} className="text-xs px-3 py-1 rounded-full bg-accent-100 dark:bg-accent-900/30 text-accent-700 dark:text-accent-300">
              {tag.startsWith('#') ? tag : `#${tag}`}
            </span>
          ))}
        </div>
      )}

      {quote.notes && (
        <div className="pt-2 border-t border-gray-200 dark:border-white/10">
          <p className="text-sm text-gray-700 dark:text-gray-300 flex items-start gap-2">
            <MessageCircle className="w-4 h-4 mt-0.5 flex-shrink-0 text-primary-600 dark:text-accent-400" />
            <span>{quote.notes}</span>
          </p>
        </div>
      )}

      <div className="flex gap-2 pt-3">
        {onExport && (
          <button
            onClick={onExport}
            className="flex-1 flex items-center justify-center gap-1 bg-blue-100 dark:bg-blue-900/20 hover:bg-blue-200 dark:hover:bg-blue-900/40 text-blue-700 dark:text-blue-300 py-2 rounded-lg text-sm font-medium transition"
          >
            <Image className="w-4 h-4" />
            Export
          </button>
        )}
        {onEdit && (
          <button
            onClick={() => onEdit(quote)}
            className="flex-1 flex items-center justify-center gap-1 bg-blue-100 dark:bg-blue-900/20 hover:bg-blue-200 dark:hover:bg-blue-900/40 text-blue-700 dark:text-blue-300 py-2 rounded-lg text-sm font-medium transition"
          >
            <Edit2 className="w-4 h-4" />
            Edit
          </button>
        )}
        {onDelete && (
          <button
            onClick={() => onDelete(quote.id)}
            className="flex-1 flex items-center justify-center gap-1 bg-red-100 dark:bg-red-900/20 hover:bg-red-200 dark:hover:bg-red-900/40 text-red-700 dark:text-red-300 py-2 rounded-lg text-sm font-medium transition"
          >
            <Trash2 className="w-4 h-4" />
            Delete
          </button>
        )}
      </div>
    </div>
  )
}
