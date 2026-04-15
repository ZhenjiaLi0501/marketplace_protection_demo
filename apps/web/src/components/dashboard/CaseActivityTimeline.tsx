type ActivityItem = {
  id: number;
  caseId: string;
  actionType: string;
  message: string;
  actorUserId?: string;
  actorName?: string;
  oldValue?: string | null;
  newValue?: string | null;
  createdAt: string;
};

type CaseActivityTimelineProps = {
  items: ActivityItem[];
};

function dotClass(actionType: string) {
  switch (actionType) {
    case "created":
      return "bg-[#5b7cff]";
    case "assigned":
      return "bg-[#67cf8a]";
    case "status_changed":
      return "bg-[#ffb84d]";
    default:
      return "bg-[#ff7d8a]";
  }
}

export default function CaseActivityTimeline({
  items,
}: CaseActivityTimelineProps) {
  return (
    <div className="soft-card p-6">
      <h2 className="text-[28px] font-bold text-[#2a3655]">
        Activity Timeline
      </h2>
      <div className="mt-5 space-y-6">
        {items.length === 0 ? (
          <div className="text-center text-sm text-[#8b98b6]">
            No activities yet.
          </div>
        ) : (
          items.map((item) => (
            <div key={item.id} className="flex gap-4">
              <div
                className={`mt-1 h-3.5 w-3.5 rounded-full ${dotClass(item.actionType)}`}
              />
              <div>{item.message}</div>
              <div className="mt-1 text-sm text-[#8b98b6]">
                {item.actorName ? `${item.actorName} .` : ""}
                {new Date(item.createdAt).toLocaleString()}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
