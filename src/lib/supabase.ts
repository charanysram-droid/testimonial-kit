import { createClient } from '@supabase/supabase-js';

const supabaseUrl =
  import.meta.env.VITE_SUPABASE_URL || 'https://fvhynwrfvbkoiozyjfga.supabase.co';
const supabaseAnonKey =
  import.meta.env.VITE_SUPABASE_ANON_KEY ||
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZ2aHlud3JmdmJrb2lvenlqZmdhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTgzNzA5NzcsImV4cCI6MjExMzk0Njk3N30.VWKXSVrZfwiqmLeOf_04sosKD-Yz4L-s_mmuluJyz30';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
