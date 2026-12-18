import { useState, useEffect } from 'react'
import { X } from 'lucide-react'

export default function QuoteForm({ books, selectedBook, quote, initialBookId, onSubmit, onClose }) {
  const [formData, setFormData] = useState({
    text: '',
    bookId: initialBookId || selectedBook?.id || '',
    chapterPageNumber: '',
    notes: '',
    tags: ''
  })

  useEffect(() => {
    if (quote) {
      setFormData({
        text: quote.text,
        bookId: quote.bookId || quote.book_id,
        chapterPageNumber: quote.chapterPageNumber || quote.page_number || '',
        notes: quote.notes || '',
        tags: (quote.tags || []).join(', ')
      })
    } else if (initialBookId) {
      setFormData(prev => ({
        ...prev,
        bookId: initialBookId
      }))
    } else if (selectedBook) {
      setFormData(prev => ({
        ...prev,
        bookId: selectedBook.id
      }))
    }
  }, [quote, selectedBook, initialBookId])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (formData.text && formData.bookId) {
      const tags = formData.tags
        .split(',')
        .map(tag => tag.trim())
        .filter(tag => tag.length > 0)

      onSubmit({
        ...formData,
        tags
      })

      if (!quote) {
        setFormData({
          text: '',
          bookId: selectedBook?.id || '',
          chapterPageNumber: '',
          notes: '',
          tags: ''
        })
      }
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="glass rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 flex justify-between items-center p-6 border-b border-white/10 bg-white/50 dark:bg-black/50 backdrop-blur">
          <h2 className="text-2xl font-display font-bold">
            {quote ? 'Edit Quote' : 'Save a Quote'}
          </h2>
          <button onClick={onClose} className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100">
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div>
            <label className="block text-sm font-medium mb-2">Select Book *</label>
            <select
              name="bookId"
              value={formData.bookId}
              onChange={handleChange}
              className="w-full bg-gray-800 text-white glass rounded px-3 py-2 border border-gray-700 dark:bg-gray-800 dark:text-white dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-primary-500"
              required
            >
              <option value="" style={{ backgroundColor: '#1f2937', color: 'white' }}>Choose a book</option>
              {books.map(book => (
                <option key={book.id} value={book.id} style={{ backgroundColor: '#1f2937', color: 'white' }}>
                  {book.title} by {book.author}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Quote Text *</label>
            <textarea
              name="text"
              value={formData.text}
              onChange={handleChange}
              placeholder="Enter the memorable passage..."
              rows="4"
              className="w-full glass rounded px-3 py-2 border border-gray-300 dark:border-white/20 focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Chapter/Page</label>
              <input
                type="text"
                name="chapterPageNumber"
                value={formData.chapterPageNumber}
                onChange={handleChange}
                placeholder="e.g., Chapter 5 or Page 42"
                className="w-full glass rounded px-3 py-2 border border-gray-300 dark:border-white/20 focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Tags</label>
              <input
                type="text"
                name="tags"
                value={formData.tags}
                onChange={handleChange}
                placeholder="#wisdom, #favorite"
                className="w-full glass rounded px-3 py-2 border border-gray-300 dark:border-white/20 focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Your Thoughts</label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              placeholder="What resonated with you about this quote?"
              rows="3"
              className="w-full glass rounded px-3 py-2 border border-gray-300 dark:border-white/20 focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-primary-600 to-accent-400 hover:from-primary-700 hover:to-accent-500 text-white font-medium py-3 rounded-lg transition"
          >
            {quote ? 'Update Quote' : 'Save Quote'}
          </button>
        </form>
      </div>
    </div>
  )
}
