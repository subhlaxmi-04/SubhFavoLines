import { supabase, USING_SUPABASE } from './supabaseClient'

const USE_SUPABASE = USING_SUPABASE

// ============ BOOKS ============

export const getBooks = async () => {
  try {
    if (!USE_SUPABASE) {
      console.log('Using localStorage for books')
      const saved = localStorage.getItem('books')
      const result = saved ? JSON.parse(saved) : []
      return Array.isArray(result) ? result : []
    }
    
    console.log('Fetching books from Supabase')
    const { data, error } = await supabase.from('books').select('*')
    if (error) {
      console.error('Error fetching books from Supabase:', error)
      return []
    }
    const result = data || []
    console.log('Fetched books:', result)
    return Array.isArray(result) ? result : []
  } catch (err) {
    console.error('Error in getBooks:', err)
    return []
  }
}

// Alias for fetchBooks
export const fetchBooks = getBooks

export const addBook = async (book) => {
  if (!USE_SUPABASE) {
    console.log('Adding book to localStorage:', book)
    const books = JSON.parse(localStorage.getItem('books') || '[]')
    const newBook = { ...book, id: Date.now() }
    books.push(newBook)
    localStorage.setItem('books', JSON.stringify(books))
    return newBook
  }

  console.log('Inserting book to Supabase:', book)
  const insertedBookData = {
    ...book,
    id: Date.now()
  }

  const { data, error } = await supabase
    .from('books')
    .insert([{
      title: book.title,
      author: book.author,
      genre: book.genre,
      cover_url: book.coverImageUrl,
      status: book.status,
      rating: book.rating || null,
      pages: book.pages || null,
      completion_date: book.completedDate || null,
      mmc: book.mmc || null,
      fmc: book.fmc || null
    }])
    .select()

  if (error) {
    console.error('Database Insert Error (Book):', error.message, error.details)
    throw new Error(`Failed to add book: ${error.message}`)
  }

  console.log('Book insert response:', data)
  const result = (data && data.length > 0) ? data[0] : insertedBookData
  console.log('Returning book object:', result)
  return result
}

export const updateBook = async (bookId, updates) => {
  if (!USE_SUPABASE) {
    const books = JSON.parse(localStorage.getItem('books') || '[]')
    const idx = books.findIndex(b => b.id === bookId)
    if (idx !== -1) {
      books[idx] = { ...books[idx], ...updates }
      localStorage.setItem('books', JSON.stringify(books))
    }
    return books[idx]
  }

  console.log('Updating book in Supabase, ID:', bookId, 'Updates:', updates)
  const updateData = {}
  
  // Map all possible fields - handle both camelCase and snake_case field names
  if (updates.title) updateData.title = updates.title
  if (updates.author) updateData.author = updates.author
  if (updates.genre) updateData.genre = updates.genre
  if (updates.coverImageUrl) updateData.cover_url = updates.coverImageUrl
  if (updates.cover_url) updateData.cover_url = updates.cover_url
  if (updates.status) updateData.status = updates.status
  if (updates.rating !== undefined) updateData.rating = updates.rating
  if (updates.completedDate) updateData.completion_date = updates.completedDate
  if (updates.completion_date) updateData.completion_date = updates.completion_date
  if (updates.mmc !== undefined) updateData.mmc = updates.mmc || null
  if (updates.fmc !== undefined) updateData.fmc = updates.fmc || null
  if (updates.review !== undefined) updateData.review = updates.review || null

  console.log('Sending to Supabase:', updateData)

  const { data, error } = await supabase
    .from('books')
    .update(updateData)
    .eq('id', bookId)
    .select()

  if (error) {
    console.error('Update Error:', error.message, error.details)
    throw new Error(`Failed to update book: ${error.message}`)
  }
  
  console.log('Book update response:', data)
  const result = (data && data.length > 0) ? data[0] : { id: bookId, ...updateData }
  console.log('Returning updated book:', result)
  return result
}

export const deleteBook = async (bookId) => {
  if (!USE_SUPABASE) {
    const books = JSON.parse(localStorage.getItem('books') || '[]')
    const filtered = books.filter(b => b.id !== bookId)
    localStorage.setItem('books', JSON.stringify(filtered))
    return true
  }

  const { error } = await supabase
    .from('books')
    .delete()
    .eq('id', bookId)

  if (error) {
    console.error('Error deleting book:', error)
    return false
  }
  return true
}

// ============ QUOTES ============

export const getQuotes = async () => {
  try {
    if (!USE_SUPABASE) {
      const saved = localStorage.getItem('quotes')
      const result = saved ? JSON.parse(saved) : []
      return Array.isArray(result) ? result : []
    }

    const { data, error } = await supabase.from('quotes').select('*')
    if (error) {
      console.error('Error fetching quotes:', error)
      return []
    }
    const result = data || []
    return Array.isArray(result) ? result : []
  } catch (err) {
    console.error('Error in getQuotes:', err)
    return []
  }
}

// Alias for fetchQuotes
export const fetchQuotes = getQuotes

export const addQuote = async (quote) => {
  if (!USE_SUPABASE) {
    console.log('Adding quote to localStorage:', quote)
    const quotes = JSON.parse(localStorage.getItem('quotes') || '[]')
    const newQuote = { ...quote, id: Date.now(), is_favorite: false }
    quotes.push(newQuote)
    localStorage.setItem('quotes', JSON.stringify(quotes))
    return newQuote
  }

  console.log('Inserting quote to Supabase:', quote)
  
  const { data, error } = await supabase
    .from('quotes')
    .insert([{
      book_id: quote.book_id,
      book_title: quote.book_title || '',
      author: quote.author || '',
      quote_text: quote.quote_text,
      page_number: quote.page_number || null,
      chapter: quote.chapter || null,
      tag: quote.tag || null,
      character: quote.character || null,
      is_favorite: false
    }])
    .select()

  if (error) {
    console.error('Database Insert Error (Quote):', error.message, error.details)
    throw new Error(`Failed to add quote: ${error.message}`)
  }

  console.log('Quote insert response:', data)
  const result = (data && data.length > 0) ? data[0] : { ...quote, id: Date.now(), is_favorite: false }
  console.log('Returning quote object:', result)
  return result
}

export const updateQuote = async (quoteId, updatedFields) => {
  if (!USE_SUPABASE) {
    const quotes = JSON.parse(localStorage.getItem('quotes') || '[]')
    const idx = quotes.findIndex(q => q.id === quoteId)
    if (idx !== -1) {
      quotes[idx] = { ...quotes[idx], ...updatedFields }
      localStorage.setItem('quotes', JSON.stringify(quotes))
      return quotes[idx]
    }
    return null
  }

  console.log('Updating quote in Supabase, ID:', quoteId, 'Updates:', updatedFields)
  const updateData = {}
  
  if (updatedFields.quote_text) updateData.quote_text = updatedFields.quote_text
  if (updatedFields.page_number !== undefined) updateData.page_number = updatedFields.page_number
  if (updatedFields.chapter !== undefined) updateData.chapter = updatedFields.chapter
  if (updatedFields.tag !== undefined) updateData.tag = updatedFields.tag
  if (updatedFields.character !== undefined) updateData.character = updatedFields.character
  if (updatedFields.is_favorite !== undefined) updateData.is_favorite = updatedFields.is_favorite

  const { data, error } = await supabase
    .from('quotes')
    .update(updateData)
    .eq('id', quoteId)
    .select()

  if (error) {
    console.error('Error updating quote in Supabase:', error.message)
    return null
  }
  console.log('Quote updated:', data?.[0])
  return data?.[0]
}

export const toggleFavoriteQuote = async (quoteId, currentStatus) => {
  return updateQuote(quoteId, { is_favorite: !currentStatus })
}

export const deleteQuote = async (quoteId) => {
  if (!USE_SUPABASE) {
    const quotes = JSON.parse(localStorage.getItem('quotes') || '[]')
    const filtered = quotes.filter(q => q.id !== quoteId)
    localStorage.setItem('quotes', JSON.stringify(filtered))
    return true
  }

  console.log('Deleting quote from Supabase, ID:', quoteId)
  const { error } = await supabase
    .from('quotes')
    .delete()
    .eq('id', quoteId)

  if (error) {
    console.error('Error deleting quote from Supabase:', error.message)
    return false
  }
  console.log('Quote deleted successfully')
  return true
}
