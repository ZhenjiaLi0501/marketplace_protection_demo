const jobs = [
  {
    title: "Sync ebay",
    desc: "cases 5 seconds ago",
    time: "3 m ago",
  },
  {
    title: "Notify analyst",
    desc: "3rd cases Amazon ago",
    time: "45 m ago",
  },
  {
    title: "Generate dashboard",
    desc: "3d amazon case 1 mute ago",
    time: "1 m ago",
  },
  {
    title: "Submit Amazon case",
    desc: "boans 5 secnts ago",
    time: "23 m",
  },
];

export default function JobQueueCard() {
  return (
    <section className="soft-card p-6">
      <div className="flex items-center justify-between">
        <h2 className="text-[30px] font-bold text-[#2a3655]">
          BullMQ Job Queue
        </h2>
        <button className="rounded-full bg-white/70 px-3 py-1 text-sm text-[#7c89a8] shadow-sm">
          •••
        </button>
      </div>

      <div className="mt-5 rounded-[18px] bg-white/70 p-4 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="h-3.5 w-3.5 rounded-full bg-[#ff8899]" />
            <span className="text-lg font-semibold text-[#3b4a68]">Active</span>
            <span className="text-sm text-[#94a3b8]">(3 jobs, 6)</span>
          </div>
          <span className="text-[#94a3b8]">•••</span>
        </div>
      </div>

      <div className="mt-5 space-y-4">
        {jobs.map((job) => (
          <div
            key={job.title}
            className="rounded-[20px] bg-white/72 p-5 shadow-sm"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#eef3ff] text-[#5b7cff]">
                  ⌁
                </div>

                <div>
                  <div className="text-xl font-semibold text-[#2d3b58]">
                    {job.title}
                  </div>
                  <div className="mt-1 text-sm text-[#8b98b6]">{job.desc}</div>
                </div>
              </div>

              <div className="text-sm text-[#94a3b8]">{job.time}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
