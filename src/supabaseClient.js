import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://ufiqzxhxrabbqwaizuhi.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVmaXF6eGh4cmFiYnF3YWl6dWhpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjY1NDMyOTMsImV4cCI6MjA4MjExOTI5M30.MjLCcNld4J7AK3f5yXt3RgcLqm47ofiqXaT7TjCguVw'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)