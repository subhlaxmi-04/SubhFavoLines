# SubhFavoLines

A modern, full-stack web application designed for avid readers to track their books and save memorable quotes.

## Features

### 📚 Dashboard & Bookshelf
- Add books with details: Title, Author, Genre, Cover Image URL, and Reading Status
- Filter books by Status (Want to Read, Currently Reading, Read), Author, or Genre
- Quick stats: Total books read and total quotes saved
- Random Quote of the Day feature

### ✨ Quote & Phrase Library
- Add, edit, and delete quotes or memorable phrases
- Link quotes to specific books
- Add chapter/page numbers for easy reference
- Personal notes and thoughts for each quote
- Tag system (#inspiration, #favorite, etc.)
- Powerful search functionality (by keyword, tag, author, or book title)

### 🎨 UI/UX
- Clean, minimalist aesthetic perfect for reading enthusiasts
- Dark and light mode support
- Mobile-responsive design for adding quotes while reading
- Easy one-click quote addition from book cards
- Smooth transitions and intuitive navigation

## Tech Stack

- **Frontend**: React 18, Vite, Tailwind CSS
- **Backend**: Express.js (optional)
- **Storage**: LocalStorage (browser) or JSON file (server)
- **Icons**: Lucide React

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository
```bash
cd SubhFavoLines
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm run dev
```

The app will open at `http://localhost:5173`

### Build for Production
```bash
npm run build
```

## Project Structure

```
SubhFavoLines/
├── src/
│   ├── components/
│   │   ├── Header.jsx           # App header with logo
│   │   ├── BookCard.jsx         # Book display component
│   │   ├── BookForm.jsx         # Add/Edit book form
│   │   ├── QuoteCard.jsx        # Quote display component
│   │   ├── QuoteForm.jsx        # Add/Edit quote form
│   │   └── StatCard.jsx         # Statistics display
│   ├── pages/
│   │   ├── Dashboard.jsx        # Main dashboard with bookshelf
│   │   └── QuoteLibrary.jsx     # Quote search and management
│   ├── App.jsx                  # Main app component
│   ├── main.jsx                 # Entry point
│   └── index.css                # Global styles
├── public/
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── package.json
└── README.md
```

## Usage Guide

### Adding a Book
1. Click "Add Book" on the Dashboard
2. Fill in the book details (Title, Author, Genre, Status)
3. Optionally add a cover image URL
4. Click "Add Book"

### Adding a Quote
**From Dashboard:**
- Click "Add Quote" on any book card

**From Quote Library:**
- Click "Add Quote" and select a book
- Enter the quote text
- (Optional) Add chapter/page number, notes, and tags
- Click "Save Quote"

### Searching Quotes
- Use the search bar to find quotes by text, notes, author, or book title
- Filter by specific book or tag
- Use "Clear All" to reset filters

### Managing Books & Quotes
- Delete books or quotes using the trash button
- Edit quotes using the edit button
- Update book status from the dashboard

## Data Persistence

Data is automatically saved to browser's LocalStorage, so your books and quotes persist between sessions.

For a server-based setup, run:
```bash
node server.js
```

The server will start on `http://localhost:3001` and save data to `data.json`.

## Browser Support

- Chrome/Chromium (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Tips for Power Users

- **Quick Add**: Use the "Add Quote" button on book cards for faster quote addition
- **Organization**: Use tags to organize quotes by theme or mood
- **Discovery**: Check the Quote of the Day for a random gem from your collection
- **Search**: Search by author or book title to find all related quotes quickly

## Future Enhancements

- Favorite quotes toggle
- Sharing quotes on social media
- PDF export of books and quotes
- Reading statistics and insights
- Cloud sync across devices
- Mobile app version

## License

MIT

## Contributing

Feel free to fork and create pull requests for any improvements!

---

Happy reading and quote collecting! 📖✨
