import { createClient } from '@supabase/supabase-js'

const SUPABASE_URL = 'https://qwcwutgvovyyqunqsxia.supabase.co'
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InF3Y3d1dGd2b3Z5eXF1bnFzeGlhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzkzNTE0MDgsImV4cCI6MjA5NDkyNzQwOH0.RZs2lrg0eRVvX72miGwcrm2PRrIhh0oHaedkqaXJZNc'

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_ANON_KEY
)