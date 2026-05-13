import { sampleActivity } from "@/data/sampleActivity";

function timeAgo(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (days > 0) return `${days}d ago`;
  if (hours > 0) return `${hours}h ago`;
  if (minutes > 0) return `${minutes}m ago`;
  return "Just now";
}

export default function ActivityTimeline() {
  return (
    <div className="rounded-2xl p-5 bg-white border border-gray-200 shadow-sm">
      <h2 className="text-sm font-bold text-slate-700 mb-5 uppercase tracking-wider">Activity Timeline</h2>

      <div className="relative">
        {/* Vertical line */}
        <div
          className="absolute left-4 top-0 bottom-0 w-px"
          style={{ background: "linear-gradient(180deg, rgb(30,58,138), rgba(126,34,206,0.3), transparent)" }}
        />

        <div className="space-y-5 pl-10">
          {sampleActivity.map((item) => (
            <div key={item.id} className="relative">
              {/* Timeline dot */}
              <div
                className="absolute -left-[2.15rem] w-7 h-7 rounded-full flex items-center justify-center text-sm bg-white border-2"
                style={{ borderColor: item.color + "50" }}
              >
                {item.icon}
              </div>

              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="text-sm font-semibold text-slate-800 leading-snug">{item.action}</div>
                  <div className="text-xs text-slate-500 mt-0.5">{item.detail}</div>
                </div>
                <span className="text-xs text-slate-400 font-mono flex-shrink-0">{timeAgo(item.timestamp)}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
