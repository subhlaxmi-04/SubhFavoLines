import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import Footer from '../components/Footer'
import BookForm from '../components/BookForm'
import QuoteForm from '../components/QuoteForm'

export default function MainDashboard({ books, quotes, onAddBook, onUpdateBook, onAddQuote }) {
  const navigate = useNavigate()
  const [showBookForm, setShowBookForm] = useState(false)
  const [showQuoteForm, setShowQuoteForm] = useState(false)

  const stats = useMemo(() => {
    const booksArray = Array.isArray(books) ? books : []
    const quotesArray = Array.isArray(quotes) ? quotes : []
    
    const booksRead = booksArray.filter(b => b.status === 'Read').length
    const booksWishlist = booksArray.filter(b => b.status === 'Want to Read').length
    const currentlyReading = booksArray.filter(b => b.status === 'Currently Reading').length
    const totalQuotes = quotesArray.length

    return {
      booksRead,
      booksWishlist,
      totalQuotes,
      currentlyReading
    }
  }, [books, quotes])

  const randomQuote = useMemo(() => {
    const quotesArray = Array.isArray(quotes) ? quotes : []
    if (quotesArray.length === 0) return null
    const today = new Date().toDateString()
    const seed = today.split('').reduce((a, b) => a + b.charCodeAt(0), 0)
    return quotesArray[seed % quotesArray.length]
  }, [quotes])

  const handleSubmitQuote = (quoteData) => {
    onAddQuote({
      text: quoteData.text,
      chapterPageNumber: quoteData.chapterPageNumber,
      notes: quoteData.notes,
      tags: quoteData.tags,
      bookId: parseInt(quoteData.bookId)
    })
    setShowQuoteForm(false)
  }

  return (
    <div className="relative h-screen w-screen overflow-hidden z-10">
      {/* Absolutely Centered Hero Text Block */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center z-20 w-full max-w-5xl px-6 flex flex-col items-center">
        <p className="font-sans font-bold text-2xl md:text-3xl text-white tracking-wide mb-4 drop-shadow-md">
          Welcome Back, Subh Laxmi 🤍
        </p>
        <h1 className="font-sans font-light text-4xl md:text-5xl lg:text-6xl text-white tracking-normal leading-tight max-w-5xl mx-auto drop-shadow-lg">
          The Stories I've Loved, the Quotes I've Saved, and the Pages I've Yet to Turn.
        </h1>

        {/* Combined Glass Capsule Container */}
        <div className="mt-8 inline-flex items-center gap-2 p-1.5 rounded-full bg-slate-900/40 backdrop-blur-md border border-white/20 shadow-2xl">
          {/* Primary Action - Add a Book */}
          <button
            onClick={() => navigate('/books-to-read')}
            className="flex items-center gap-2 bg-white text-slate-900 hover:bg-slate-100 font-medium px-6 py-2.5 rounded-full text-sm transition shadow-md"
          >
            <span>Add a Book</span>
            <span className="bg-slate-900 text-white p-1 rounded-full text-xs">→</span>
          </button>

          {/* Secondary Action - Add a Quote */}
          <button
            onClick={() => navigate('/quotes-saved')}
            className="flex items-center gap-2 bg-transparent hover:bg-white/10 text-white font-medium px-6 py-2.5 rounded-full text-sm transition"
          >
            <span>Add a Quote</span>
            <span className="text-white/70 text-xs">→</span>
          </button>
        </div>
      </div>

      {/* Bottom Stats - Absolutely Positioned */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-30 w-full max-w-5xl grid grid-cols-2 md:grid-cols-4 gap-8 text-center px-6">
        <div>
          <span className="text-xs uppercase tracking-widest text-white/70 font-medium block mb-1">Books Read</span>
          <span className="text-3xl md:text-4xl font-light text-white drop-shadow-md">{stats.booksRead}</span>
        </div>
        <div>
          <span className="text-xs uppercase tracking-widest text-white/70 font-medium block mb-1">In Wishlist</span>
          <span className="text-3xl md:text-4xl font-light text-white drop-shadow-md">{stats.booksWishlist}</span>
        </div>
        <div>
          <span className="text-xs uppercase tracking-widest text-white/70 font-medium block mb-1">Quotes Saved</span>
          <span className="text-3xl md:text-4xl font-light text-white drop-shadow-md">{stats.totalQuotes}</span>
        </div>
        <div>
          <span className="text-xs uppercase tracking-widest text-white/70 font-medium block mb-1">Reading Now</span>
          <span className="text-3xl md:text-4xl font-light text-white drop-shadow-md">{stats.currentlyReading}</span>
        </div>
      </div>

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
          onSubmit={handleSubmitQuote}
          onClose={() => setShowQuoteForm(false)}
        />
      )}

      {/* Footer */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 text-center text-white/80 font-sans font-semibold text-xs tracking-widest uppercase z-30 drop-shadow-md">
        Made with love by Subh Laxmi 🤍
      </div>
    </div>
  )
}
