// src/supabaseClient.js
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://mawgejlhzgegpvwkonzl.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1hd2dlamxoemdlZ3B2d2tvbnpsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTk4MjU4MDcsImV4cCI6MjA3NTQwMTgwN30.GrnaA20iA6NSHBXHhv6M5PZiHYvKkXvgRfrlPQOWUMg'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
