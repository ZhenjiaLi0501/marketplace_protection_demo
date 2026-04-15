export default function OverviewCard() {
  return (
    <section className="soft-card p-6">
      <div className="flex items-center justify-between">
        <h2 className="text-[30px] font-bold text-[#2a3655]">Case Overview</h2>
        <button className="rounded-full bg-white/70 px-3 py-1 text-sm text-[#7c89a8] shadow-sm">
          •••
        </button>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-[22px] bg-white/65 p-5">
          <div className="text-lg font-semibold text-[#4a5a7a]">
            Open Cases by Marketplace
          </div>

          <div className="mt-8 flex h-[250px] items-end justify-center gap-14">
            <div className="flex flex-col items-center">
              <div className="mb-4 text-sm text-[#94a3b8]">10</div>
              <div className="h-[130px] w-16 rounded-t-[16px] bg-gradient-to-b from-[#ffc661] to-[#f59e0b]" />
              <div className="mt-4 text-[22px] font-semibold text-[#4a5a7a]">
                Amazon
              </div>
            </div>

            <div className="flex flex-col items-center">
              <div className="mb-4 text-sm text-[#94a3b8]">6</div>
              <div className="h-[90px] w-16 rounded-t-[16px] bg-gradient-to-b from-[#6ca9ff] to-[#3b82f6]" />
              <div className="mt-4 text-[22px] font-semibold text-[#4a5a7a]">
                eBay
              </div>
            </div>
          </div>

          <div className="mt-6 flex items-center gap-6 text-sm text-[#7c89a8]">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-[#3b82f6]" />
              <span>Open 18</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-[#f6b84f]" />
              <span>eBay 6</span>
            </div>
          </div>
        </div>

        <div className="rounded-[22px] bg-white/65 p-5">
          <div className="text-lg font-semibold text-[#4a5a7a]">
            Case Status
          </div>

          <div className="mt-8 flex flex-col items-center justify-center">
            <div className="relative flex h-[240px] w-[240px] items-center justify-center rounded-full bg-[conic-gradient(#5b7cff_0deg_95deg,#ff7d8a_95deg_160deg,#5ed2a0_160deg_280deg,#f6c667_280deg_360deg)]">
              <div className="flex h-[140px] w-[140px] flex-col items-center justify-center rounded-full bg-white text-center shadow-inner">
                <div className="text-[42px] font-bold leading-none text-[#24314f]">
                  191
                </div>
                <div className="mt-2 text-base text-[#7c89a8]">Cases</div>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-x-8 gap-y-4 text-sm text-[#7c89a8]">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-[#5b7cff]" />
                <span>Open</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-[#ff7d8a]" />
                <span>Submitted</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-[#5ed2a0]" />
                <span>Under Review 145</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-[#f6c667]" />
                <span>Resolved 5</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
