'use client';

import { useState, FormEvent, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabaseBrowser';
import { Lock, LogIn } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [redirecting, setRedirecting] = useState(false);

  // Listen for auth state changes as backup redirect mechanism
  useEffect(() => {
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (event, session) => {
      console.log('[Auth Listener] Event:', event, 'Session:', !!session);
      
      if (event === 'SIGNED_IN' && session) {
        console.log('[Auth Listener] SIGNED_IN detected, initiating redirect');
        setRedirecting(true);
        
        // Give a moment for session to be persisted to cookies
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        console.log('[Auth Listener] Calling router.push(/dashboard)');
        router.push('/dashboard');
        
        console.log('[Auth Listener] Router.push called');
      }
    });

    return () => {
      subscription?.unsubscribe();
    };
  }, [router]);

  const handleLogin = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      console.log('[Login] Attempting login for:', email);
      
      const { data, error: authError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      console.log('[Login] Response received - User:', !!data?.user, 'Error:', authError?.message);

      if (authError) {
        console.error('[Login] Auth error:', authError);
        setError(authError.message || 'Failed to login. Please check your credentials.');
        setIsLoading(false);
        return;
      }

      if (!data?.user) {
        console.error('[Login] No user data returned');
        setError('Login failed: No user data received. Please try again.');
        setIsLoading(false);
        return;
      }

      console.log('[Login] Login successful for user:', data.user.email);
      console.log('[Login] Session data:', data.session);
      
      // Primary redirect method - explicit navigation
      console.log('[Login] Initiating redirect to /dashboard');
      setRedirecting(true);
      
      // Wait briefly for cookies to be set via middleware
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Try router.push first (Next.js method)
      console.log('[Login] Calling router.push(/dashboard)');
      router.push('/dashboard');
      
      // If router.push doesn't work, fallback to window.location
      setTimeout(() => {
        console.log('[Login] Fallback check - current URL:', window.location.pathname);
        if (window.location.pathname === '/login') {
          console.log('[Login] Still on login page, using window.location.href fallback');
          console.log('[Login] Access token:', data.session?.access_token?.substring(0, 20) + '...');
          window.location.href = '/dashboard';
          console.log('[Login] window.location.href called, page should reload');
        }
      }, 1500);
      
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unexpected error occurred';
      console.error('[Login] Exception:', errorMessage);
      setError(errorMessage);
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo/Icon */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-500 mb-4">
            <Lock className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">Staff Login</h1>
          <p className="text-gray-400">Authorized personnel only</p>
        </div>

        {/* Login Card */}
        <div className="rounded-lg border border-cyan-500/30 bg-slate-800/50 p-8 backdrop-blur-sm shadow-2xl">
          <form onSubmit={handleLogin} className="space-y-6">
            {/* Error Message */}
            {error && (
              <div className="rounded-lg border border-red-500/50 bg-red-500/10 p-4 text-sm text-red-300">
                {error}
              </div>
            )}

            {/* Email Field */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError(null);
                }}
                placeholder="staff@example.com"
                autoComplete="email"
                required
                className="w-full rounded-lg border border-cyan-500/30 bg-slate-700 px-4 py-2 text-white placeholder-gray-500 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/30 transition"
              />
            </div>

            {/* Password Field */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-300 mb-2">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError(null);
                }}
                placeholder="••••••••"
                autoComplete="current-password"
                required
                className="w-full rounded-lg border border-cyan-500/30 bg-slate-700 px-4 py-2 text-white placeholder-gray-500 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/30 transition"
              />
            </div>

            {/* Login Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 px-6 py-2 font-semibold text-white transition hover:from-cyan-400 hover:to-blue-400 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-cyan-400/50 flex items-center justify-center gap-2"
            >
              <LogIn className="w-4 h-4" />
              {isLoading ? 'Logging in...' : 'Login'}
            </button>
          </form>

          {/* Info Section */}
          <div className="mt-6 pt-6 border-t border-cyan-500/30">
            <p className="text-xs text-gray-400 text-center">
              This area is restricted to authorized staff members only. All access is logged for security purposes.
            </p>
          </div>
        </div>

        {/* Back Link */}
        <div className="mt-6 text-center">
          <a href="/" className="text-cyan-400 hover:text-cyan-300 text-sm font-semibold">
            ← Back to Home
          </a>
        </div>
      </div>
    </main>
  );
}
