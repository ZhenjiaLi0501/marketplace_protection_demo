export default function Header() {
  return (
    <header className="border-b border-slate-200 bg-white px-6 py-4">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-lg font-semibold text-slate-800">
            Analyst Workspace
          </h1>
          <p className="text-sm text-slate-500">
            Monitor marketplace enforcement actions in real time
          </p>
        </div>

        <div className="flex items-center gap-3">
          <input
            type="text"
            placeholder="Search cases..."
            className="w-64 rounded-lg border border-slate-200 px-4 py-2 text-sm outline-none focus:border-blue-500"
          />
          <div className="rounded-full bg-slate-200 px-4 py-2 text-sm font-medium text-slate-700">
            John Doe
          </div>
        </div>
      </div>
    </header>
  );
}
