const updates = [
  {
    title: "Amazon",
    desc: "Counterfeit listing removed",
    time: "19 mine ago",
    color: "bg-[#ffb84d]",
  },
  {
    title: "eBay",
    desc: "Trambert infringement under sediew",
    time: "30 mine ago",
    color: "bg-[#5b9cff]",
  },
  {
    title: "Shopify",
    desc: "Cetprigut infringement updated",
    time: "1 hlou ago",
    color: "bg-[#67cf8a]",
  },
  {
    title: "Anna White",
    desc: "Cetprigut dolon updated",
    time: "2 have ago",
    color: "bg-[#2e3a67]",
  },
];

export default function UpdatesCard() {
  return (
    <section className="soft-card p-6">
      <div className="flex items-center justify-between">
        <h2 className="text-[30px] font-bold text-[#2a3655]">
          Enforcement Updates
        </h2>
        <button className="rounded-full bg-white/70 px-3 py-1 text-sm text-[#7c89a8] shadow-sm">
          •••
        </button>
      </div>

      <div className="mt-5 space-y-4">
        {updates.map((item) => (
          <div
            key={item.title + item.time}
            className="rounded-[20px] bg-white/72 p-5 shadow-sm"
          >
            <div className="flex items-start gap-4">
              <div
                className={`mt-1 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-white ${item.color}`}
              >
                ●
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-3">
                  <div className="text-xl font-semibold text-[#2d3b58]">
                    {item.title}
                  </div>
                  <div className="text-sm text-[#94a3b8]">{item.time}</div>
                </div>
                <div className="mt-1 text-sm text-[#8b98b6]">{item.desc}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-5 rounded-full bg-white/60 px-5 py-3 text-center text-sm text-[#8b98b6]">
        ⌂ c20hop ⌘ 1.5rαfhφs ♡ coanberk
      </div>
    </section>
  );
}
