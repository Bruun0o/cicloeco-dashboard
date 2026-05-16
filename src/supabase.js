import { createClient } from '@supabase/supabase-js';

// As mesmas credenciais que você usou lá no código do Arduino!
const supabaseUrl = 'https://jclpabzrfsiykhxlmbic.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpjbHBhYnpyZnNpeWtoeGxtYmljIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg4MzExNTMsImV4cCI6MjA5NDQwNzE1M30.PRLXWURVPRtJVrQSFyQDo43RbW5o7VD-QKrcOcF8LAI'; 

export const supabase = createClient(supabaseUrl, supabaseKey);