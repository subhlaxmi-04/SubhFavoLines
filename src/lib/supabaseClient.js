import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

console.log('Supabase URL:', supabaseUrl ? 'configured' : 'NOT CONFIGURED')
console.log('Supabase Key:', supabaseAnonKey ? 'configured' : 'NOT CONFIGURED')

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('Supabase credentials not configured. Using localStorage fallback.')
}

export const supabase = createClient(supabaseUrl || '', supabaseAnonKey || '')
export const USING_SUPABASE = !!supabaseUrl && !!supabaseAnonKey
