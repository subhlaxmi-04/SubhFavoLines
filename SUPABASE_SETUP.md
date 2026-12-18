# Supabase Setup Guide for SubhFavoLines

## Step 1: Create Free Supabase Account
1. Go to https://supabase.com
2. Click "Start your project for free"
3. Sign up with email or GitHub
4. Create a new project (name: "subfavolines", region: closest to you)
5. Wait for project to initialize (~2 min)

## Step 2: Get API Keys
1. Go to Project Settings → API
2. Copy **Project URL** and **anon public key**
3. Open `.env.local` in project root
4. Paste credentials:
```
VITE_SUPABASE_URL=your_project_url_here
VITE_SUPABASE_ANON_KEY=your_anon_key_here
```

## Step 3: Create Database Tables
Go to Supabase Dashboard → SQL Editor → Create new query. Run this:

```sql
-- Create books table
CREATE TABLE books (
  id BIGSERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  author TEXT NOT NULL,
  genre TEXT NOT NULL,
  cover_url TEXT,
  status TEXT CHECK (status IN ('Read', 'Want to Read', 'Currently Reading')),
  rating INTEGER,
  pages INTEGER,
  completion_date DATE,
  priority TEXT CHECK (priority IN ('High', 'Medium', 'Low')),
  review TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Create quotes table
CREATE TABLE quotes (
  id BIGSERIAL PRIMARY KEY,
  book_id BIGINT NOT NULL REFERENCES books(id) ON DELETE CASCADE,
  quote_text TEXT NOT NULL,
  page_number TEXT,
  notes TEXT,
  tags TEXT[] DEFAULT '{}',
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Enable RLS (Row Level Security)
ALTER TABLE books ENABLE ROW LEVEL SECURITY;
ALTER TABLE quotes ENABLE ROW LEVEL SECURITY;

-- Create policies (allow all operations - change for production)
CREATE POLICY "Allow all operations on books" 
  ON books FOR ALL USING (true) WITH CHECK (true);

CREATE POLICY "Allow all operations on quotes" 
  ON quotes FOR ALL USING (true) WITH CHECK (true);
```

## Step 4: Start App
```bash
npm run dev
```

Data will now persist permanently in Supabase database!

## Troubleshooting
- **"Connection failed"** → Check `.env.local` credentials
- **"Table not found"** → Run SQL queries from Step 3
- **"Still using localStorage"** → Remove `.env.local` comment lines

## Switch Back to localStorage (Optional)
- Delete `.env.local` or comment out variables
- App falls back to localStorage automatically
