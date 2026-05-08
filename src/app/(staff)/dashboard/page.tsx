import { redirect } from 'next/navigation';
import { supabase } from '@/lib/supabaseServer';
import DashboardClient from './DashboardClient';

export default async function DashboardPage() {
  console.log('[Dashboard Page] Rendering dashboard page');
  
  // Check if user is authenticated
  const {
    data: { session },
    error: sessionError,
  } = await supabase.auth.getSession();

  console.log('[Dashboard Page] Session check:');
  console.log('  - Session exists:', !!session);
  console.log('  - User:', session?.user?.email);
  console.log('  - Error:', sessionError?.message);

  // Redirect if no session exists
  if (!session) {
    console.log('[Dashboard Page] No session found, redirecting to /login');
    redirect('/login');
  }

  if (sessionError) {
    console.log('[Dashboard Page] Session error detected:', sessionError.message);
    redirect('/login');
  }

  // Verify the session is still valid
  if (!session.user) {
    console.log('[Dashboard Page] Session exists but no user data, redirecting to /login');
    redirect('/login');
  }

  console.log('[Dashboard Page] User authenticated:', session.user.email);

  // Fetch reports for the dashboard
  const { data: reports, error: reportsError } = await supabase
    .from('reports')
    .select('*')
    .order('created_at', { ascending: false });

  if (reportsError) {
    console.error('[Dashboard Page] Error fetching reports:', reportsError);
  }

  console.log('[Dashboard Page] Reports fetched:', reports?.length || 0);

  return (
    <DashboardClient
      initialReports={reports || []}
      userEmail={session.user?.email || 'Staff'}
    />
  );
}

