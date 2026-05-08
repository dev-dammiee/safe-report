import { createServerClient, type CookieOptions } from '@supabase/ssr';
import { cookies } from 'next/headers';

export const supabase = createServerClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  {
    cookies: {
      get(name: string) {
        const cookieStore = cookies();
        return cookieStore.get(name)?.value;
      },
      set(name: string, value: string, options: CookieOptions) {
        try {
          const cookieStore = cookies();
          cookieStore.set(name, value, options);
        } catch (error) {
          // Handle errors during cookie setting
        }
      },
      remove(name: string, options: CookieOptions) {
        try {
          const cookieStore = cookies();
          cookieStore.set(name, '', options);
        } catch (error) {
          // Handle errors during cookie removal
        }
      },
    },
  }
);