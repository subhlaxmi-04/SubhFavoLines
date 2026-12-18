import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Moon, Sun } from 'lucide-react'
import MainDashboard from './pages/MainDashboard'
import BooksRead from './pages/BooksRead'
import BooksToRead from './pages/BooksToRead'
import QuotesSaved from './pages/QuotesSaved'
import Authors from './pages/Authors'
import AmbientPlayer from './components/AmbientPlayer'
import { getBooks, getQuotes, addBook as dbAddBook, addQuote as dbAddQuote, updateBook as dbUpdateBook, updateQuote as dbUpdateQuote, deleteBook as dbDeleteBook, deleteQuote as dbDeleteQuote } from './lib/database'
import './App.css'

function App() {
  const [darkMode, setDarkMode] = useState(false)
  const [books, setBooks] = useState([])
  const [quotes, setQuotes] = useState([])
  const [loading, setLoading] = useState(true)

  // Load data from database/localStorage on mount
  useEffect(() => {
    const loadData = async () => {
      try {
        const savedDarkMode = localStorage.getItem('darkMode') === 'true'
        setDarkMode(savedDarkMode)
        
        const booksData = await getBooks()
        const quotesData = await getQuotes()
        
        console.log('Loaded books:', booksData, 'Type:', typeof booksData, 'IsArray:', Array.isArray(booksData))
        console.log('Loaded quotes:', quotesData, 'Type:', typeof quotesData, 'IsArray:', Array.isArray(quotesData))
        
        setBooks(Array.isArray(booksData) ? booksData : [])
        setQuotes(Array.isArray(quotesData) ? quotesData : [])
        setLoading(false)
      } catch (err) {
        console.error('Error loading data:', err)
        setBooks([])
        setQuotes([])
        setLoading(false)
      }
    }
    
    loadData()
  }, [])

  // Update HTML class for dark mode
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
    localStorage.setItem('darkMode', darkMode)
  }, [darkMode])

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  const addBook = async (book) => {
    try {
      console.log('App.addBook called with:', book)
      const newBook = await dbAddBook(book)
      console.log('dbAddBook returned:', newBook)
      if (newBook) {
        console.log('Adding book to state:', newBook)
        setBooks(prev => {
          const updated = Array.isArray(prev) ? [...prev, newBook] : [newBook]
          console.log('Books state updated:', updated)
          return updated
        })
      } else {
        console.warn('dbAddBook returned falsy value:', newBook)
      }
    } catch (err) {
      console.error('Error in App.addBook:', err.message)
    }
  }

  const updateBook = async (id, updatedBook) => {
    try {
      console.log('App.updateBook called with ID:', id, 'Updates:', updatedBook)
      const result = await dbUpdateBook(id, updatedBook)
      console.log('dbUpdateBook returned:', result)
      if (result) {
        setBooks(prev => {
          const prevArray = Array.isArray(prev) ? prev : []
          const updated = prevArray.map(b => b.id === id ? { ...b, ...result } : b)
          console.log('Updated books state:', updated)
          return updated
        })
      } else {
        console.warn('dbUpdateBook returned falsy value')
      }
    } catch (err) {
      console.error('Error in App.updateBook:', err.message)
    }
  }

  const deleteBook = async (id) => {
    try {
      console.log('App.deleteBook called with ID:', id)
      await dbDeleteBook(id)
      setBooks(prev => {
        const prevArray = Array.isArray(prev) ? prev : []
        return prevArray.filter(b => b.id !== id)
      })
      setQuotes(prev => {
        const prevArray = Array.isArray(prev) ? prev : []
        return prevArray.filter(q => q.book_id !== id)
      })
    } catch (err) {
      console.error('Error in App.deleteBook:', err.message)
    }
  }

  const addQuote = async (quote) => {
    try {
      console.log('App.addQuote called with:', quote)
      const newQuote = await dbAddQuote(quote)
      console.log('dbAddQuote returned:', newQuote)
      if (newQuote) {
        console.log('Adding quote to state:', newQuote)
        setQuotes(prev => {
          const updated = Array.isArray(prev) ? [...prev, newQuote] : [newQuote]
          console.log('Quotes state updated:', updated)
          return updated
        })
      } else {
        console.warn('dbAddQuote returned falsy value:', newQuote)
      }
    } catch (err) {
      console.error('Error in App.addQuote:', err.message)
    }
  }

  const updateQuote = async (id, updatedQuote) => {
    try {
      console.log('App.updateQuote called with ID:', id, 'Updates:', updatedQuote)
      await dbUpdateQuote(id, updatedQuote)
      setQuotes(prev => {
        const prevArray = Array.isArray(prev) ? prev : []
        return prevArray.map(q => q.id === id ? { ...q, ...updatedQuote } : q)
      })
    } catch (err) {
      console.error('Error in App.updateQuote:', err.message)
    }
  }

  const deleteQuote = async (id) => {
    try {
      console.log('App.deleteQuote called with ID:', id)
      await dbDeleteQuote(id)
      setQuotes(prev => {
        const prevArray = Array.isArray(prev) ? prev : []
        return prevArray.filter(q => q.id !== id)
      })
    } catch (err) {
      console.error('Error in App.deleteQuote:', err.message)
    }
  }

  return (
    <Router>
      <div
        className="min-h-screen w-full relative"
        style={{
          backgroundImage: "url('/lavender.jpg')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        {/* Subtle Backdrop Overlay */}
        <div className="fixed inset-0 bg-indigo-950/20 backdrop-blur-[1px] pointer-events-none z-0" />

        {/* Ambient Soundscape Player - Global Audio */}
        <AmbientPlayer />

        {/* Top Left Logo/Brand Title */}
        <div className="fixed top-6 left-8 z-50 text-white font-sans font-medium text-lg tracking-wide opacity-90 drop-shadow-md">
          SubhFavoLines 🤍
        </div>

        {/* Top Glass Navigation Bar */}
        <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-8 px-8 py-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-sm font-medium shadow-lg">
          <button
            onClick={() => window.location.href = '/'}
            className="hover:text-white/70 transition"
          >
            Dashboard
          </button>
          <button
            onClick={() => window.location.href = '/books-read'}
            className="hover:text-white/70 transition"
          >
            Books Read
          </button>
          <button
            onClick={() => window.location.href = '/books-to-read'}
            className="hover:text-white/70 transition"
          >
            Books to Read
          </button>
          <button
            onClick={() => window.location.href = '/quotes-saved'}
            className="hover:text-white/70 transition"
          >
            Quotes Saved
          </button>
          <button
            onClick={() => window.location.href = '/authors'}
            className="hover:text-white/70 transition"
          >
            Authors
          </button>
          <button
            onClick={toggleDarkMode}
            className="p-2 rounded-lg bg-white/20 hover:bg-white/30 transition ml-4"
            aria-label="Toggle dark mode"
          >
            {darkMode ? (
              <Sun className="w-4 h-4" />
            ) : (
              <Moon className="w-4 h-4" />
            )}
          </button>
        </nav>

        {/* Main Content - No Sidebar */}
        <div className="flex-1 relative z-10 min-h-screen flex flex-col">
          {/* Page Content */}
          <main className="flex-1 overflow-auto">
            {loading ? (
              <div className="flex items-center justify-center h-full">
                <div className="text-center">
                  <p className="text-lg text-white">Loading...</p>
                </div>
              </div>
            ) : (
              <Routes>
                <Route 
                  path="/" 
                  element={
                    <MainDashboard
                      books={books}
                      quotes={quotes}
                      onAddBook={addBook}
                      onUpdateBook={updateBook}
                      onAddQuote={addQuote}
                    />
                  } 
                />
                <Route 
                  path="/books-read" 
                  element={
                    <BooksRead
                      books={books}
                      quotes={quotes}
                      onUpdateBook={updateBook}
                      onDeleteBook={deleteBook}
                      onAddQuote={addQuote}
                      onAddBook={addBook}
                    />
                  } 
                />
                <Route 
                  path="/books-to-read" 
                  element={
                    <BooksToRead
                      books={books}
                      onAddBook={addBook}
                      onUpdateBook={updateBook}
                      onDeleteBook={deleteBook}
                    />
                  } 
                />
                <Route 
                  path="/quotes-saved" 
                  element={
                    <QuotesSaved
                      books={books}
                      quotes={quotes}
                      onAddQuote={addQuote}
                      onUpdateQuote={updateQuote}
                      onDeleteQuote={deleteQuote}
                    />
                  } 
                />
                <Route 
                  path="/authors" 
                  element={
                    <Authors
                      books={books}
                      quotes={quotes}
                    />
                  } 
                />
              </Routes>
            )}
          </main>
        </div>
      </div>
    </Router>
  )
}

export default App
