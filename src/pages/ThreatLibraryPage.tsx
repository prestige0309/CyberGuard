import { useState } from "react";
import { Search, X, ChevronDown, Shield, AlertTriangle } from "lucide-react";
import { threats } from "@/constants/threats";
import type { Threat } from "@/types";

const FILTERS = ["All", "Critical", "High", "Medium"] as const;
type Filter = typeof FILTERS[number];

function ThreatModal({ threat, onClose }: { threat: Threat; onClose: () => void }) {
  const severityStyle = {
    Critical: { bg: "bg-red-50", border: "border-red-200", text: "text-red-600" },
    High: { bg: "bg-amber-50", border: "border-amber-200", text: "text-amber-600" },
    Medium: { bg: "bg-yellow-50", border: "border-yellow-200", text: "text-yellow-600" },
  }[threat.severity];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
      <div
        className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl z-10 bg-white border border-gray-200 shadow-2xl"
        onClick={e => e.stopPropagation()}
      >
        <div className="p-6">
          {/* Header */}
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center gap-4">
              <span className="text-4xl">{threat.icon}</span>
              <div>
                <h2 className="text-xl font-bold text-slate-800">{threat.name}</h2>
                <span
                  className={`text-xs font-mono font-bold px-2 py-0.5 rounded border ${severityStyle.bg} ${severityStyle.border} ${severityStyle.text}`}
                >
                  {threat.severity.toUpperCase()} SEVERITY
                </span>
              </div>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-700 hover:bg-gray-100 transition-colors"
            >
              <X size={16} />
            </button>
          </div>

          {/* Overview */}
          <div className="mb-6">
            <h3 className="text-xs uppercase tracking-wider text-slate-400 mb-2 font-mono">Overview</h3>
            <p className="text-slate-600 leading-relaxed">{threat.details}</p>
          </div>

          {/* Impact */}
          <div className="rounded-xl p-4 mb-6 bg-red-50 border border-red-200">
            <div className="flex items-center gap-2 mb-2">
              <AlertTriangle size={14} className="text-red-500" />
              <h3 className="text-xs uppercase tracking-wider text-red-600 font-mono font-bold">Potential Impact</h3>
            </div>
            <p className="text-sm text-slate-700">{threat.impact}</p>
          </div>

          {/* Prevention */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Shield size={14} className="text-green-600" />
              <h3 className="text-xs uppercase tracking-wider text-green-600 font-mono font-bold">How to Protect Yourself</h3>
            </div>
            <ul className="space-y-2.5">
              {threat.prevention.map((tip, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-slate-600">
                  <div
                    className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 text-xs font-mono font-bold bg-green-100 text-green-600 border border-green-200"
                  >
                    {i + 1}
                  </div>
                  {tip}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

function ThreatCard({ threat, onClick }: { threat: Threat; onClick: () => void }) {
  const severityClass = {
    Critical: "severity-critical",
    High: "severity-high",
    Medium: "severity-medium",
  }[threat.severity];

  const severityBg = {
    Critical: "bg-red-50/50",
    High: "bg-amber-50/50",
    Medium: "bg-yellow-50/50",
  }[threat.severity];

  return (
    <div
      className={`glass-card-hover p-5 cursor-pointer ${severityBg}`}
      onClick={onClick}
    >
      <div className="flex items-start justify-between mb-3">
        <span className="text-3xl">{threat.icon}</span>
        <span className={severityClass}>{threat.severity}</span>
      </div>
      <h3 className="font-bold text-slate-800 mb-2">{threat.name}</h3>
      <p className="text-sm text-slate-500 leading-relaxed line-clamp-3 mb-4">{threat.description}</p>
      <button
        className="flex items-center gap-1 text-xs text-blue-600 hover:text-blue-900 transition-colors font-medium"
        onClick={onClick}
      >
        Learn More <ChevronDown size={12} />
      </button>
    </div>
  );
}

export default function ThreatLibraryPage() {
  const [filter, setFilter] = useState<Filter>("All");
  const [search, setSearch] = useState("");
  const [selectedThreat, setSelectedThreat] = useState<Threat | null>(null);

  const filtered = threats.filter(t => {
    const matchesSeverity = filter === "All" || t.severity === filter;
    const matchesSearch = search === "" ||
      t.name.toLowerCase().includes(search.toLowerCase()) ||
      t.description.toLowerCase().includes(search.toLowerCase());
    return matchesSeverity && matchesSearch;
  });

  const counts = {
    All: threats.length,
    Critical: threats.filter(t => t.severity === "Critical").length,
    High: threats.filter(t => t.severity === "High").length,
    Medium: threats.filter(t => t.severity === "Medium").length,
  };

  return (
    <div className="min-h-screen pt-24 pb-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-mono mb-4 border bg-red-50 border-red-200 text-red-600">
            <AlertTriangle size={12} />
            LIVE THREAT DATABASE
          </div>
          <h1 className="text-4xl font-black mb-4 text-slate-800">
            Cyber <span className="gradient-text">Threat Library</span>
          </h1>
          <p className="text-slate-500 max-w-xl mx-auto">
            Deep-dive into the tactics, techniques, and procedures used by cybercriminals —
            and learn exactly how to defend against them.
          </p>
        </div>

        {/* Search + Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search threats..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-white border border-gray-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-colors text-sm"
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
              >
                <X size={14} />
              </button>
            )}
          </div>
          <div className="flex gap-2">
            {FILTERS.map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 border ${
                  filter === f
                    ? "border-blue-300 bg-blue-100 text-blue-900"
                    : "border-gray-200 text-slate-500 hover:text-blue-900 hover:bg-blue-50"
                }`}
              >
                {f}
                <span className="ml-1.5 text-xs font-mono opacity-60">({counts[f]})</span>
              </button>
            ))}
          </div>
        </div>

        {/* Results count */}
        <div className="text-sm text-slate-400 mb-6 font-mono">
          Showing {filtered.length} of {threats.length} threats
          {search && <span> matching "<span className="text-blue-600">{search}</span>"</span>}
        </div>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filtered.map(threat => (
              <ThreatCard
                key={threat.id}
                threat={threat}
                onClick={() => setSelectedThreat(threat)}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="text-4xl mb-4">🔍</div>
            <h3 className="text-lg font-semibold mb-2 text-slate-800">No threats found</h3>
            <p className="text-slate-500 text-sm">Try adjusting your search or filter</p>
          </div>
        )}
      </div>

      {/* Modal */}
      {selectedThreat && (
        <ThreatModal
          threat={selectedThreat}
          onClose={() => setSelectedThreat(null)}
        />
      )}
    </div>
  );
}
