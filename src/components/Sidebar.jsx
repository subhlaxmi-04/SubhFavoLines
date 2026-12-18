import { Link, useLocation } from 'react-router-dom'
import { BookOpen, Menu, X, Home, BookMarked, Heart, MessageSquare } from 'lucide-react'

export default function Sidebar({ sidebarOpen, setSidebarOpen }) {
  const location = useLocation()

  const navItems = [
    { path: '/', label: 'Dashboard', icon: Home },
    { path: '/books-read', label: 'Books Read', icon: BookMarked },
    { path: '/books-to-read', label: 'Books to Read', icon: Heart },
    { path: '/quotes-saved', label: 'Quotes Saved', icon: MessageSquare },
  ]

  const isActive = (path) => location.pathname === path

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="md:hidden fixed top-4 left-4 z-50 p-2 rounded-lg bg-white dark:bg-dark-800 glass"
      >
        {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Sidebar */}
      <div
        className={`${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        } fixed md:relative w-64 min-h-screen h-full glass border-r border-gray-200 dark:border-white/10 p-6 flex flex-col justify-between transition-transform duration-300 z-40`}
      >
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 mb-8 hover:opacity-80 transition">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-accent-400 to-primary-600 flex items-center justify-center">
            <BookOpen className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-display font-bold text-primary-900 dark:text-primary-100">
              SubhFavo
            </h1>
            <p className="text-xs text-gray-600 dark:text-gray-400">Literary Hub</p>
          </div>
        </Link>

        {/* Navigation */}
        <nav className="flex-1 space-y-2">
          {navItems.map(({ path, label, icon: Icon }) => (
            <Link
              key={path}
              to={path}
              onClick={() => setSidebarOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                isActive(path)
                  ? 'glass-hover bg-white/40 dark:bg-white/10 text-primary-700 dark:text-accent-400 font-medium'
                  : 'text-gray-700 dark:text-gray-300 hover:text-primary-700 dark:hover:text-accent-400 hover:glass'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{label}</span>
            </Link>
          ))}
        </nav>

        {/* Footer Info */}
        <div className="glass-hover p-4 rounded-lg text-sm text-gray-600 dark:text-gray-400 text-center">
          <p className="mb-1 font-medium text-primary-700 dark:text-accent-400">
            "A reader lives a thousand lives..."
          </p>
          <p className="text-xs italic">— George R.R. Martin</p>
        </div>
      </div>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black/20 z-30"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </>
  )
}
