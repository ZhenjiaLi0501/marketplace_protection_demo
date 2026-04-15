type CasesFiltersProps = {
  initialValues?: {
    search?: string;
    marketplace?: string;
    status?: string;
    priority?: string;
  };
};

export default function CasesFilters({ initialValues }: CasesFiltersProps) {
  return (
    <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
      <h2 className="text-[28px] font-bold text-[#2a3655]">Case Registry</h2>

      <form method="GET" action="/cases" className="flex flex-wrap gap-3">
        <div className="flex h-11 items-center rounded-2xl bg-white/70 px-4 shadow-sm">
          <span className="mr-3 text-[#94a3b8]">⌕</span>
          <input
            type="text"
            name="search"
            defaultValue={initialValues?.search ?? ""}
            placeholder="Search case title or ID..."
            className="w-[240px] bg-transparent text-sm text-[#334155] outline-none placeholder:text-[#a0aec0]"
          />
        </div>

        <select
          name="marketplace"
          defaultValue={initialValues?.marketplace ?? ""}
          className="rounded-xl border border-white/50 bg-white/70 px-4 py-2 text-sm text-[#73829f] outline-none"
        >
          <option value="">Marketplace</option>
          <option value="Amazon">Amazon</option>
          <option value="eBay">eBay</option>
          <option value="Shopify">Shopify</option>
        </select>

        <select
          name="status"
          defaultValue={initialValues?.status ?? ""}
          className="rounded-xl border border-white/50 bg-white/70 px-4 py-2 text-sm text-[#73829f] outline-none"
        >
          <option value="">Status</option>
          <option value="Open">Open</option>
          <option value="Under Review">Under Review</option>
          <option value="Submitted">Submitted</option>
          <option value="Resolved">Resolved</option>
          <option value="Rejected">Rejected</option>
        </select>

        <select
          name="priority"
          defaultValue={initialValues?.priority ?? ""}
          className="rounded-xl border border-white/50 bg-white/70 px-4 py-2 text-sm text-[#73829f] outline-none"
        >
          <option value="">Priority</option>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>

        <button
          type="submit"
          className="rounded-xl border border-white/50 bg-white/70 px-4 py-2 text-sm font-semibold text-[#5f6f96] shadow-sm"
        >
          Search
        </button>

        <a
          href="/cases"
          className="rounded-xl border border-white/50 bg-white/70 px-4 py-2 text-sm font-semibold text-[#5f6f96] shadow-sm"
        >
          Reset
        </a>
      </form>
    </div>
  );
}
