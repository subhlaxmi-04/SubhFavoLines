import express from 'express'
import cors from 'cors'
import bodyParser from 'body-parser'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const app = express()
const PORT = 3001

// Middleware
app.use(cors())
app.use(bodyParser.json())

// Data persistence file
const dataFile = path.join(__dirname, 'data.json')

// Initialize data file if it doesn't exist
if (!fs.existsSync(dataFile)) {
  fs.writeFileSync(dataFile, JSON.stringify({ books: [], quotes: [] }))
}

// Helper to read data
function readData() {
  try {
    const data = fs.readFileSync(dataFile, 'utf8')
    return JSON.parse(data)
  } catch {
    return { books: [], quotes: [] }
  }
}

// Helper to write data
function writeData(data) {
  fs.writeFileSync(dataFile, JSON.stringify(data, null, 2))
}

// Routes

// Get all books
app.get('/api/books', (req, res) => {
  const data = readData()
  res.json(data.books)
})

// Add book
app.post('/api/books', (req, res) => {
  const data = readData()
  const book = {
    ...req.body,
    id: Date.now(),
    createdAt: new Date().toISOString()
  }
  data.books.push(book)
  writeData(data)
  res.json(book)
})

// Update book
app.put('/api/books/:id', (req, res) => {
  const data = readData()
  const bookIndex = data.books.findIndex(b => b.id === parseInt(req.params.id))
  if (bookIndex > -1) {
    data.books[bookIndex] = { ...data.books[bookIndex], ...req.body }
    writeData(data)
    res.json(data.books[bookIndex])
  } else {
    res.status(404).json({ error: 'Book not found' })
  }
})

// Delete book
app.delete('/api/books/:id', (req, res) => {
  const data = readData()
  data.books = data.books.filter(b => b.id !== parseInt(req.params.id))
  data.quotes = data.quotes.filter(q => q.bookId !== parseInt(req.params.id))
  writeData(data)
  res.json({ success: true })
})

// Get all quotes
app.get('/api/quotes', (req, res) => {
  const data = readData()
  res.json(data.quotes)
})

// Add quote
app.post('/api/quotes', (req, res) => {
  const data = readData()
  const quote = {
    ...req.body,
    id: Date.now(),
    createdAt: new Date().toISOString()
  }
  data.quotes.push(quote)
  writeData(data)
  res.json(quote)
})

// Update quote
app.put('/api/quotes/:id', (req, res) => {
  const data = readData()
  const quoteIndex = data.quotes.findIndex(q => q.id === parseInt(req.params.id))
  if (quoteIndex > -1) {
    data.quotes[quoteIndex] = { ...data.quotes[quoteIndex], ...req.body }
    writeData(data)
    res.json(data.quotes[quoteIndex])
  } else {
    res.status(404).json({ error: 'Quote not found' })
  }
})

// Delete quote
app.delete('/api/quotes/:id', (req, res) => {
  const data = readData()
  data.quotes = data.quotes.filter(q => q.id !== parseInt(req.params.id))
  writeData(data)
  res.json({ success: true })
})

// Start server
app.listen(PORT, () => {
  console.log(`SubhFavoLines API server running on http://localhost:${PORT}`)
})
