'use client';

import { useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { submitReport } from '@/app/actions/submitReport';

export default function ReportForm() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    dormBlock: '',
    incidentDate: '',
    description: '',
    codeWord: '',
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    setError(null);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    // Validate form fields
    if (
      !formData.dormBlock ||
      !formData.incidentDate ||
      !formData.description ||
      !formData.codeWord
    ) {
      setError('All fields are required');
      setIsLoading(false);
      return;
    }

    try {
      const result = await submitReport(formData);

      if (result.success) {
        // Redirect to status page with success message
        router.push('/status?submitted=true');
      } else {
        setError(result.error || 'Failed to submit report');
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'An unexpected error occurred'
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-4 sm:p-8">
      <div className="mx-auto max-w-2xl">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="mb-2 text-4xl font-bold text-white">Safe Report</h1>
          <p className="text-cyan-400">
            Anonymous incident reporting system
          </p>
        </div>

        {/* Form Card */}
        <div className="rounded-lg border border-cyan-500/30 bg-slate-800/50 p-8 backdrop-blur-sm shadow-2xl">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Error Message */}
            {error && (
              <div className="rounded-lg border border-red-500/50 bg-red-500/10 p-4 text-sm text-red-300">
                {error}
              </div>
            )}

            {/* Dorm Block */}
            <div>
              <label htmlFor="dormBlock" className="block text-sm font-medium text-gray-300 mb-2">
                Dorm Block <span className="text-red-400">*</span>
              </label>
              <select
                id="dormBlock"
                name="dormBlock"
                value={formData.dormBlock}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-cyan-500/30 bg-slate-700 px-4 py-2 text-white placeholder-gray-500 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/30 transition"
              >
                <option value="">Select a dorm block...</option>
                <option value="Block A">Block A</option>
                <option value="Block B">Block B</option>
                <option value="Block C">Block C</option>
                <option value="Block D">Block D</option>
                <option value="Block E">Block E</option>
                <option value="Other">Other</option>
              </select>
            </div>

            {/* Incident Date */}
            <div>
              <label htmlFor="incidentDate" className="block text-sm font-medium text-gray-300 mb-2">
                Incident Date <span className="text-red-400">*</span>
              </label>
              <input
                id="incidentDate"
                type="date"
                name="incidentDate"
                value={formData.incidentDate}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-cyan-500/30 bg-slate-700 px-4 py-2 text-white placeholder-gray-500 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/30 transition"
              />
            </div>

            {/* Description */}
            <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-300 mb-2">
                Description <span className="text-red-400">*</span>
              </label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                required
                rows={5}
                placeholder="Describe the incident in detail..."
                className="w-full rounded-lg border border-cyan-500/30 bg-slate-700 px-4 py-2 text-white placeholder-gray-500 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/30 transition resize-none"
              />
            </div>

            {/* Code Word */}
            <div>
              <label htmlFor="codeWord" className="block text-sm font-medium text-gray-300 mb-2">
                Code Word <span className="text-red-400">*</span>
              </label>
              <input
                id="codeWord"
                type="password"
                name="codeWord"
                value={formData.codeWord}
                onChange={handleChange}
                required
                placeholder="Create a secret code word to check your report status"
                className="w-full rounded-lg border border-cyan-500/30 bg-slate-700 px-4 py-2 text-white placeholder-gray-500 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/30 transition"
              />
              <p className="mt-2 text-xs text-gray-400">
                You'll need this to check your report status later
              </p>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 px-6 py-3 font-semibold text-white transition hover:from-cyan-400 hover:to-blue-400 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-cyan-400/50"
            >
              {isLoading ? 'Submitting...' : 'Submit Report'}
            </button>

            {/* Info Section */}
            <div className="rounded-lg bg-cyan-500/10 border border-cyan-500/30 p-4 mt-6">
              <p className="text-sm text-cyan-300">
                <span className="font-semibold">Your privacy is protected:</span> This report is
                completely anonymous. We only store the information you provide to help make our
                community safer.
              </p>
            </div>
          </form>
        </div>

        {/* Footer Links */}
        <div className="mt-8 text-center">
          <p className="text-gray-400 text-sm">
            Already submitted a report?{' '}
            <a href="/status" className="text-cyan-400 hover:text-cyan-300 font-semibold">
              Check your status
            </a>
          </p>
        </div>
      </div>
    </main>
  );
}
