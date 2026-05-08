'use client';

import { useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabaseBrowser';
import { Download, LogOut, MoreVertical } from 'lucide-react';

interface Report {
  id: number;
  dorm_block: string;
  incident_date: string;
  description: string;
  code_word: string;
  status: string;
  created_at: string;
  updated_at: string;
}

interface DashboardClientProps {
  initialReports: Report[];
  userEmail: string;
}

export default function DashboardClient({
  initialReports,
  userEmail,
}: DashboardClientProps) {
  const router = useRouter();
  const [reports, setReports] = useState<Report[]>(initialReports);
  const [statusFilter, setStatusFilter] = useState('all');
  const [dormFilter, setDormFilter] = useState('all');
  const [isUpdating, setIsUpdating] = useState<number | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<number | null>(null);

  // Filter reports
  const filteredReports = reports.filter((report) => {
    const statusMatch = statusFilter === 'all' || report.status === statusFilter;
    const dormMatch = dormFilter === 'all' || report.dorm_block === dormFilter;
    return statusMatch && dormMatch;
  });

  // Get unique dorm blocks
  const dormBlocks = Array.from(new Set(reports.map((r) => r.dorm_block))).sort();

  const handleStatusChange = async (reportId: number, newStatus: string) => {
    setIsUpdating(reportId);

    try {
      const { error } = await supabase
        .from('reports')
        .update({ status: newStatus, updated_at: new Date().toISOString() })
        .eq('id', reportId);

      if (error) {
        console.error('Error updating report:', error);
        alert('Failed to update report status');
      } else {
        // Update local state
        setReports((prev) =>
          prev.map((r) =>
            r.id === reportId ? { ...r, status: newStatus } : r
          )
        );
        setIsMobileMenuOpen(null);
      }
    } catch (err) {
      console.error('Update error:', err);
      alert('An unexpected error occurred');
    } finally {
      setIsUpdating(reportId);
    }
  };

  const handleLogout = async () => {
    try {
      await supabase.auth.signOut();
      router.push('/login');
    } catch (err) {
      console.error('Logout error:', err);
    }
  };

  const handleExportCSV = () => {
    if (filteredReports.length === 0) {
      alert('No reports to export');
      return;
    }

    // Create CSV header
    const headers = [
      'ID',
      'Dorm Block',
      'Incident Date',
      'Description',
      'Status',
      'Submitted Date',
    ];

    // Create CSV rows
    const rows = filteredReports.map((report) => [
      report.id,
      report.dorm_block,
      new Date(report.incident_date).toLocaleDateString(),
      `"${report.description.replace(/"/g, '""')}"`, // Escape quotes
      report.status,
      new Date(report.created_at).toLocaleString(),
    ]);

    // Combine header and rows
    const csvContent = [
      headers.join(','),
      ...rows.map((row) => row.join(',')),
    ].join('\n');

    // Create blob and download
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);

    link.setAttribute('href', url);
    link.setAttribute('download', `reports-${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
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
        return 'New';
      case 'reviewed':
        return 'Reviewed';
      case 'action_taken':
        return 'Action Taken';
      default:
        return status;
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <header className="border-b border-cyan-500/30 bg-slate-800/50 backdrop-blur-sm sticky top-0 z-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
          <div className="flex items-center justify-between gap-4">
            <div className="flex-1">
              <h1 className="text-2xl sm:text-3xl font-bold text-white">Reports Dashboard</h1>
              <p className="text-sm text-gray-400 mt-1">Logged in as: {userEmail}</p>
            </div>
            <div className="flex items-center gap-2 sm:gap-4">
              <button
                onClick={handleExportCSV}
                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-white transition hover:from-cyan-400 hover:to-blue-400"
              >
                <Download className="w-4 h-4" />
                <span className="hidden sm:inline">Export CSV</span>
              </button>
              <button
                onClick={handleLogout}
                className="inline-flex items-center gap-2 rounded-lg border border-cyan-500/30 px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-cyan-300 transition hover:bg-cyan-500/10"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Filters */}
      <div className="border-b border-cyan-500/30 bg-slate-800/30 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Status Filter */}
            <div>
              <label className="block text-xs sm:text-sm font-medium text-gray-300 mb-2">
                Status
              </label>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full rounded-lg border border-cyan-500/30 bg-slate-700 px-3 py-2 text-xs sm:text-sm text-white focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/30 transition"
              >
                <option value="all">All Statuses</option>
                <option value="new">New</option>
                <option value="reviewed">Reviewed</option>
                <option value="action_taken">Action Taken</option>
              </select>
            </div>

            {/* Dorm Block Filter */}
            <div>
              <label className="block text-xs sm:text-sm font-medium text-gray-300 mb-2">
                Dorm Block
              </label>
              <select
                value={dormFilter}
                onChange={(e) => setDormFilter(e.target.value)}
                className="w-full rounded-lg border border-cyan-500/30 bg-slate-700 px-3 py-2 text-xs sm:text-sm text-white focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/30 transition"
              >
                <option value="all">All Dorms</option>
                {dormBlocks.map((dorm) => (
                  <option key={dorm} value={dorm}>
                    {dorm}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {filteredReports.length === 0 ? (
          <div className="rounded-lg border border-cyan-500/30 bg-slate-800/50 p-8 sm:p-12 text-center backdrop-blur-sm">
            <p className="text-gray-400">No reports found</p>
          </div>
        ) : (
          <>
            {/* Desktop Table View */}
            <div className="hidden lg:block rounded-lg border border-cyan-500/30 bg-slate-800/50 overflow-hidden backdrop-blur-sm shadow-2xl">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-slate-700/50 border-b border-cyan-500/30">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-cyan-300">
                        ID
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-cyan-300">
                        Dorm
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-cyan-300">
                        Incident Date
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-cyan-300">
                        Description
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-cyan-300">
                        Status
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-cyan-300">
                        Submitted
                      </th>
                      <th className="px-6 py-3 text-center text-xs font-semibold text-cyan-300">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-cyan-500/30">
                    {filteredReports.map((report) => (
                      <tr
                        key={report.id}
                        className="hover:bg-cyan-500/5 transition"
                      >
                        <td className="px-6 py-4 text-sm font-medium text-white">
                          #{report.id}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-300">
                          {report.dorm_block}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-300">
                          {new Date(report.incident_date).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-300 max-w-xs truncate">
                          {report.description}
                        </td>
                        <td className="px-6 py-4 text-sm">
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(
                              report.status
                            )}`}
                          >
                            {getStatusLabel(report.status)}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-400">
                          {new Date(report.created_at).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 text-center">
                          <div className="flex items-center justify-center gap-2">
                            {report.status !== 'action_taken' && (
                              <>
                                {report.status === 'new' && (
                                  <button
                                    onClick={() =>
                                      handleStatusChange(report.id, 'reviewed')
                                    }
                                    disabled={isUpdating === report.id}
                                    className="text-xs px-2 py-1 rounded bg-yellow-500/20 text-yellow-300 hover:bg-yellow-500/30 disabled:opacity-50 transition"
                                  >
                                    Mark Reviewed
                                  </button>
                                )}
                                <button
                                  onClick={() =>
                                    handleStatusChange(report.id, 'action_taken')
                                  }
                                  disabled={isUpdating === report.id}
                                  className="text-xs px-2 py-1 rounded bg-green-500/20 text-green-300 hover:bg-green-500/30 disabled:opacity-50 transition"
                                >
                                  Action Taken
                                </button>
                              </>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Mobile Card View */}
            <div className="lg:hidden space-y-4">
              {filteredReports.map((report) => (
                <div
                  key={report.id}
                  className="rounded-lg border border-cyan-500/30 bg-slate-800/50 p-4 backdrop-blur-sm"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="font-semibold text-white">Report #{report.id}</h3>
                      <p className="text-xs text-gray-400 mt-1">
                        {report.dorm_block}
                      </p>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(
                        report.status
                      )}`}
                    >
                      {getStatusLabel(report.status)}
                    </span>
                  </div>

                  <div className="space-y-2 mb-4 text-sm">
                    <div>
                      <p className="text-gray-400">Incident Date</p>
                      <p className="text-white">
                        {new Date(report.incident_date).toLocaleDateString()}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-400">Submitted</p>
                      <p className="text-white">
                        {new Date(report.created_at).toLocaleDateString()}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-400">Description</p>
                      <p className="text-white text-xs line-clamp-2">
                        {report.description}
                      </p>
                    </div>
                  </div>

                  {report.status !== 'action_taken' && (
                    <div className="flex gap-2">
                      {report.status === 'new' && (
                        <button
                          onClick={() =>
                            handleStatusChange(report.id, 'reviewed')
                          }
                          disabled={isUpdating === report.id}
                          className="flex-1 text-xs px-3 py-2 rounded bg-yellow-500/20 text-yellow-300 hover:bg-yellow-500/30 disabled:opacity-50 transition font-semibold"
                        >
                          Mark Reviewed
                        </button>
                      )}
                      <button
                        onClick={() =>
                          handleStatusChange(report.id, 'action_taken')
                        }
                        disabled={isUpdating === report.id}
                        className="flex-1 text-xs px-3 py-2 rounded bg-green-500/20 text-green-300 hover:bg-green-500/30 disabled:opacity-50 transition font-semibold"
                      >
                        Action Taken
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Summary */}
            <div className="mt-6 text-sm text-gray-400">
              Showing {filteredReports.length} of {reports.length} report(s)
            </div>
          </>
        )}
      </div>
    </main>
  );
}
