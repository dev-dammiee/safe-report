export default function ReportPage() {
  return (
    <div className="min-h-screen bg-[#0f172a] text-white flex flex-col items-center py-12 px-4">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-cyan-400">Safe Report</h1>
        <p className="text-slate-400 mt-2">Anonymous. No login. Just help.</p>
      </div>
      <div className="w-full max-w-xl bg-[#1e293b] p-8 rounded-xl border border-slate-700 shadow-2xl">
        <form className="space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2">Dorm Block</label>
            <input type="text" placeholder="e.g., Building A, Floor 3" className="w-full bg-[#0f172a] border border-slate-700 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Incident Date</label>
            <input type="date" className="w-full bg-[#0f172a] border border-slate-700 rounded-lg p-3 outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Description</label>
            <textarea rows={5} placeholder="Describe what happened..." className="w-full bg-[#0f172a] border border-slate-700 rounded-lg p-3 outline-none"></textarea>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Code Word</label>
            <input type="text" placeholder="Choose a secret word..." className="w-full bg-[#0f172a] border border-slate-700 rounded-lg p-3 outline-none" />
            <p className="text-cyan-500 text-xs mt-2">Choose a secret word – you'll use this to check status later</p>
          </div>
          <button className="w-full bg-blue-600 hover:bg-blue-500 transition-colors py-3 rounded-lg font-semibold text-lg">Submit Report</button>
        </form>
      </div>
      <a href="/status" className="mt-6 text-cyan-400 hover:underline text-sm">Already submitted? Check your report status</a>
    </div>
  );
}
  