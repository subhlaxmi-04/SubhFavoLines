import { useState, useEffect, useRef } from 'react'
import { X } from 'lucide-react'

export default function BookForm({ onSubmit, onClose, initialStatus = 'Want to Read' }) {
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    genre: '',
    coverImageUrl: '',
    status: initialStatus,
    priority: 'Medium',
    targetReadingDate: '',
  })

  const [searchResults, setSearchResults] = useState([])
  const [isSearching, setIsSearching] = useState(false)
  const searchTimeoutRef = useRef(null)

  const genres = [
    'Fiction', 'Mystery', 'Science Fiction', 'Fantasy', 'Romance',
    'Thriller', 'Historical Fiction', 'Biography', 'Self-Help', 'Poetry',
    'Non-Fiction', 'Adventure', 'Horror', 'Drama', 'Other'
  ]

  const statuses = ['Want to Read', 'Currently Reading', 'Read']

  // Debounced Google Books API search
  const performSearch = async (query) => {
    if (!query.trim()) {
      setSearchResults([])
      return
    }

    setIsSearching(true)
    try {
      const response = await fetch(
        `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(query)}&maxResults=5`
      )
      const data = await response.json()
      setSearchResults(data.items || [])
    } catch (err) {
      console.error('Error searching Google Books:', err)
      setSearchResults([])
    } finally {
      setIsSearching(false)
    }
  }

  const handleTitleChange = (e) => {
    const value = e.target.value
    setFormData(prev => ({
      ...prev,
      title: value
    }))

    // Debounced search
    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current)
    }
    searchTimeoutRef.current = setTimeout(() => {
      performSearch(value)
    }, 300)
  }

  const handleSelectBook = (book) => {
    const volumeInfo = book.volumeInfo
    setFormData({
      ...formData,
      title: volumeInfo.title || '',
      author: volumeInfo.authors?.[0] || '',
      coverImageUrl: volumeInfo.imageLinks?.thumbnail?.replace('http://', 'https://') || '',
      genre: volumeInfo.categories?.[0] || ''
    })
    setSearchResults([])
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Form submitted with:', formData)
    
    if (formData.title.trim() && formData.author.trim() && formData.genre) {
      console.log('Valid form, calling onSubmit')
      onSubmit(formData)
      setFormData({
        title: '',
        author: '',
        genre: '',
        coverImageUrl: '',
        status: initialStatus,
        priority: 'Medium',
        targetReadingDate: '',
      })
      setSearchResults([])
      onClose()
    } else {
      console.log('Invalid form')
      alert('Please fill in all required fields')
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="glass rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"  style={{ overflow: 'visible' }}>
        <div className="sticky top-0 flex justify-between items-center p-6 border-b border-white/10 bg-white/50 dark:bg-black/50 backdrop-blur">
          <h2 className="text-2xl font-display font-bold">Add New Book</h2>
          <button onClick={onClose} className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100">
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <div className="relative z-50">
              <label className="block text-sm font-medium mb-2">Title *</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleTitleChange}
                placeholder="Enter book title"
                className="w-full glass rounded px-3 py-2 border border-gray-300 dark:border-white/20 focus:outline-none focus:ring-2 focus:ring-primary-500"
                required
              />

              {/* Google Books Search Results Dropdown */}
              {searchResults.length > 0 && (
                <div className="absolute left-0 right-0 top-full mt-1 bg-slate-900 border border-white/20 rounded-xl shadow-2xl z-[9999] max-h-60 overflow-y-auto divide-y divide-white/10">
                  {searchResults.map((book, idx) => {
                    const volumeInfo = book.volumeInfo
                    const thumbnail = volumeInfo.imageLinks?.thumbnail?.replace('http://', 'https://')
                    return (
                      <div
                        key={idx}
                        onMouseDown={(e) => {
                          e.preventDefault()
                          handleSelectBook(book)
                        }}
                        className="p-3 hover:bg-white/10 cursor-pointer flex items-center gap-3"
                      >
                        {/* Thumbnail */}
                        {thumbnail && (
                          <div className="w-12 h-16 flex-shrink-0 rounded overflow-hidden bg-gray-700 flex items-center justify-center">
                            <img
                              src={thumbnail}
                              alt={volumeInfo.title}
                              className="w-full h-full object-cover"
                              onError={(e) => {
                                e.target.style.display = 'none'
                              }}
                            />
                          </div>
                        )}

                        {/* Book Info */}
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-white truncate">
                            {volumeInfo.title}
                          </p>
                          <p className="text-xs text-white/70 truncate">
                            {volumeInfo.authors?.[0] || 'Unknown Author'}
                          </p>
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}

              {isSearching && (
                <div className="absolute left-0 right-0 top-full mt-1 bg-slate-900 border border-white/20 rounded-xl shadow-2xl p-3 z-[9999]">
                  <p className="text-xs text-white/70 text-center">Searching...</p>
                </div>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Author *</label>
              <input
                type="text"
                name="author"
                value={formData.author}
                onChange={handleChange}
                placeholder="Enter author name"
                className="w-full glass rounded px-3 py-2 border border-gray-300 dark:border-white/20 focus:outline-none focus:ring-2 focus:ring-primary-500"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Genre *</label>
              <select
                name="genre"
                value={formData.genre}
                onChange={handleChange}
                className="w-full bg-white text-slate-900 border border-slate-300 rounded-xl px-4 py-2.5 font-medium focus:outline-none focus:ring-2 focus:ring-purple-500"
                required
              >
                <option className="bg-white text-slate-900" value="">Select a genre</option>
                {genres.map(g => (
                  <option key={g} className="bg-white text-slate-900" value={g}>{g}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Status *</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="w-full bg-white text-slate-900 border border-slate-300 rounded-xl px-4 py-2.5 font-medium focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                {statuses.map(s => (
                  <option key={s} className="bg-white text-slate-900" value={s}>{s}</option>
                ))}
              </select>
            </div>
          </div>

          {formData.status === 'Want to Read' && (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Priority</label>
                <select
                  name="priority"
                  value={formData.priority}
                  onChange={handleChange}
                  className="w-full bg-white text-slate-900 border border-slate-300 rounded-xl px-4 py-2.5 font-medium focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option className="bg-white text-slate-900">High</option>
                  <option className="bg-white text-slate-900">Medium</option>
                  <option className="bg-white text-slate-900">Low</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Target Date</label>
                <input
                  type="date"
                  name="targetReadingDate"
                  value={formData.targetReadingDate}
                  onChange={handleChange}
                  className="w-full glass rounded px-3 py-2 border border-gray-300 dark:border-white/20 focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-sm font-medium mb-2">Cover Image URL</label>
            <input
              type="url"
              name="coverImageUrl"
              value={formData.coverImageUrl}
              onChange={handleChange}
              placeholder="https://example.com/cover.jpg"
              className="w-full glass rounded px-3 py-2 border border-gray-300 dark:border-white/20 focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-primary-600 to-accent-400 hover:from-primary-700 hover:to-accent-500 text-white font-medium py-3 rounded-lg transition"
          >
            Add Book
          </button>
        </form>
      </div>
    </div>
  )
}
