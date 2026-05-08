'use client';

import { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { supabase } from '@/lib/supabaseBrowser';
import { CheckCircle, Search } from 'lucide-react';

function StatusContent() {
  const searchParams = useSearchParams();
  const submitted = searchParams.get('submitted') === 'true';
  const [codeWord, setCodeWord] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [report, setReport] = useState<any | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSearching(true);
    setError(null);
    setReport(null);

    if (!codeWord.trim()) {
      setError('Please enter your code word');
      setIsSearching(false);
      return;
    }

    try {
      const { data, error: queryError } = await supabase
        .from('reports')
        .select('*')
        .eq('code_word', codeWord)
        .order('created_at', { ascending: false })
        .limit(1)
        .single();

      if (queryError) {
        if (queryError.code === 'PGRST116') {
          setError('No report found with this code word. Please check and try again.');
        } else {
          setError(queryError.message || 'Failed to retrieve report');
        }
      } else if (data) {
        setReport(data);
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'An unexpected error occurred'
      );
    } finally {
      setIsSearching(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'new':
        return 'bg-blue-500/20 text-blue-300 border-blue-500/50';
      case 'reviewed':
        return 'bg-yellow-500/20 text-yellow-300 border-yellow-500/50';
      case 'action_taken':
        return 'bg-green-500/20 text-green-300 border-green-500/50';
      default:
        return 'bg-gray-500/20 text-gray-300 border-gray-500/50';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'new':
        return 'New - Pending Review';
      case 'reviewed':
        return 'Reviewed';
      case 'action_taken':
        return 'Action Taken';
      default:
        return status;
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-4 sm:p-8">
      <div className="mx-auto max-w-3xl">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="mb-2 text-4xl font-bold text-white">Report Status</h1>
          <p className="text-cyan-400">
            Track your anonymous report
          </p>
        </div>

        {/* Success Message */}
        {submitted && (
          <div className="mb-8 rounded-lg border border-green-500/50 bg-green-500/10 p-6 backdrop-blur-sm">
            <div className="flex items-start gap-4">
              <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0 mt-0.5" />
              <div>
                <h2 className="font-semibold text-green-300 mb-1">Report Submitted Successfully</h2>
                <p className="text-green-200/80 text-sm">
                  Thank you for helping us maintain a safer community. Your report has been received
                  anonymously and will be reviewed by our staff.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Search Form Card */}
        <div className="rounded-lg border border-cyan-500/30 bg-slate-800/50 p-8 backdrop-blur-sm shadow-2xl">
          <h2 className="text-xl font-semibold text-white mb-4">Check Your Report Status</h2>
          <p className="text-gray-400 text-sm mb-6">
            Enter the code word you created when submitting your report to check its status.
          </p>

          <form onSubmit={handleSearch} className="space-y-4">
            {error && (
              <div className="rounded-lg border border-red-500/50 bg-red-500/10 p-4 text-sm text-red-300">
                {error}
              </div>
            )}

            <div className="flex gap-3">
              <input
                type="password"
                value={codeWord}
                onChange={(e) => {
                  setCodeWord(e.target.value);
                  setError(null);
                }}
                placeholder="Enter your code word..."
                className="flex-1 rounded-lg border border-cyan-500/30 bg-slate-700 px-4 py-2 text-white placeholder-gray-500 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/30 transition"
              />
              <button
                type="submit"
                disabled={isSearching || !codeWord.trim()}
                className="rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 px-6 py-2 font-semibold text-white transition hover:from-cyan-400 hover:to-blue-400 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-cyan-400/50 flex items-center gap-2"
              >
                <Search className="w-4 h-4" />
                {isSearching ? 'Searching...' : 'Search'}
              </button>
            </div>
          </form>

          {/* Report Details */}
          {report && (
            <div className="mt-8 pt-8 border-t border-cyan-500/30 space-y-4">
              <h3 className="text-lg font-semibold text-white">Report Details</h3>

              {/* Status Badge */}
              <div className="flex items-center justify-between">
                <span className="text-gray-400">Status:</span>
                <span
                  className={`px-4 py-2 rounded-full text-sm font-semibold border ${getStatusColor(
                    report.status
                  )}`}
                >
                  {getStatusLabel(report.status)}
                </span>
              </div>

              {/* Dorm Block */}
              <div className="flex items-center justify-between">
                <span className="text-gray-400">Dorm Block:</span>
                <span className="text-white font-medium">{report.dorm_block}</span>
              </div>

              {/* Incident Date */}
              <div className="flex items-center justify-between">
                <span className="text-gray-400">Incident Date:</span>
                <span className="text-white font-medium">
                  {new Date(report.incident_date).toLocaleDateString()}
                </span>
              </div>

              {/* Submitted Date */}
              <div className="flex items-center justify-between">
                <span className="text-gray-400">Submitted:</span>
                <span className="text-white font-medium">
                  {new Date(report.created_at).toLocaleDateString()} at{' '}
                  {new Date(report.created_at).toLocaleTimeString()}
                </span>
              </div>

              {/* Description */}
              <div className="mt-6 pt-6 border-t border-cyan-500/30">
                <h4 className="text-gray-400 text-sm mb-3">Description</h4>
                <p className="text-white bg-slate-700/50 p-4 rounded-lg whitespace-pre-wrap">
                  {report.description}
                </p>
              </div>

              {/* Info Message */}
              <div className="mt-6 rounded-lg bg-cyan-500/10 border border-cyan-500/30 p-4">
                <p className="text-sm text-cyan-300">
                  <span className="font-semibold">Status Meanings:</span>
                  <br />• <span className="font-medium">New</span> - Your report is awaiting review
                  <br />• <span className="font-medium">Reviewed</span> - Staff has reviewed your report
                  <br />• <span className="font-medium">Action Taken</span> - Action has been taken based on your report
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Back Link */}
        <div className="mt-8 text-center">
          <p className="text-gray-400 text-sm">
            Need to submit a new report?{' '}
            <a href="/" className="text-cyan-400 hover:text-cyan-300 font-semibold">
              Go back home
            </a>
          </p>
        </div>
      </div>
    </main>
  );
}

export default function StatusPage() {
  return (
    <Suspense fallback={
      <main className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
        <div className="text-cyan-400">Loading...</div>
      </main>
    }>
      <StatusContent />
    </Suspense>
  );
}
