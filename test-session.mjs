import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('ERROR: Missing Supabase environment variables');
  console.log('NEXT_PUBLIC_SUPABASE_URL:', supabaseUrl ? 'SET' : 'MISSING');
  console.log('NEXT_PUBLIC_SUPABASE_ANON_KEY:', supabaseAnonKey ? 'SET' : 'MISSING');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseAnonKey);

console.log('Testing Supabase session...\n');

const { data, error } = await supabase.auth.getSession();

console.log('Session Data:', data?.session ? 'EXISTS' : 'NULL');
if (data?.session) {
  console.log('  - User Email:', data.session.user?.email);
  console.log('  - User ID:', data.session.user?.id);
  console.log('  - Expires At:', data.session.expires_at);
}

console.log('\nError:', error ? error.message : 'NONE');
