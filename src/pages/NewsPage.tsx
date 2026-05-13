import { useState } from "react";
import { ExternalLink, Calendar, Tag } from "lucide-react";
import { newsItems } from "@/constants/news";
import type { NewsItem } from "@/types";

const CATEGORIES = ["All", "Breaches", "Malware", "Privacy", "Regulations"] as const;
type Category = typeof CATEGORIES[number];

const categoryColors: Record<string, { bg: string; border: string; text: string }> = {
  Breaches: { bg: "bg-red-50", border: "border-red-200", text: "text-red-600" },
  Malware: { bg: "bg-amber-50", border: "border-amber-200", text: "text-amber-600" },
  Privacy: { bg: "bg-purple-100", border: "border-purple-200", text: "text-purple-700" },
  Regulations: { bg: "bg-blue-100", border: "border-blue-200", text: "text-blue-900" },
};

function NewsCard({ item }: { item: NewsItem }) {
  const colors = categoryColors[item.category];
  const date = new Date(item.date).toLocaleDateString("en-US", {
    month: "short", day: "numeric", year: "numeric",
  });

  return (
    <div className="glass-card-hover overflow-hidden group">
      <div className="relative h-44 overflow-hidden">
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(255,255,255,0.8), transparent)" }} />
        <span
          className={`absolute top-3 left-3 text-xs font-mono font-bold px-2.5 py-1 rounded border ${colors.bg} ${colors.border} ${colors.text}`}
        >
          {item.category}
        </span>
      </div>
      <div className="p-5">
        <div className="flex items-center gap-3 text-xs text-slate-400 mb-3">
          <span className="flex items-center gap-1">
            <Calendar size={10} />
            {date}
          </span>
          <span className="text-gray-300">•</span>
          <span className="font-medium text-slate-500">{item.source}</span>
        </div>
        <h3 className="font-bold text-slate-800 text-sm leading-snug mb-3 line-clamp-2 group-hover:text-blue-900 transition-colors">
          {item.title}
        </h3>
        <p className="text-xs text-slate-500 leading-relaxed line-clamp-3 mb-4">
          {item.summary}
        </p>
        <a
          href={item.url}
          className="flex items-center gap-1.5 text-xs text-blue-600 hover:text-blue-900 transition-colors font-medium"
        >
          Read Full Story <ExternalLink size={11} />
        </a>
      </div>
    </div>
  );
}

export default function NewsPage() {
  const [activeCategory, setActiveCategory] = useState<Category>("All");

  const filtered = newsItems.filter(
    item => activeCategory === "All" || item.category === activeCategory
  );

  return (
    <div className="min-h-screen pt-24 pb-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-mono mb-4 border bg-blue-100 border-blue-200 text-blue-900">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse" />
            CYBERSECURITY NEWS FEED
          </div>
          <h1 className="text-4xl font-black mb-4 text-slate-800">
            Cyber <span className="gradient-text">Intelligence</span>
          </h1>
          <p className="text-slate-500 max-w-xl mx-auto">
            Stay ahead of emerging threats with curated cybersecurity news,
            breach reports, and regulatory updates.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2 justify-center mb-10">
          {CATEGORIES.map(cat => {
            const colors = cat === "All" ? null : categoryColors[cat];
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 border ${
                  isActive && colors
                    ? `${colors.bg} ${colors.border} ${colors.text}`
                    : isActive
                    ? "bg-blue-100 border-blue-300 text-blue-900"
                    : "bg-white border-gray-200 text-slate-500 hover:text-blue-900 hover:bg-blue-50"
                }`}
              >
                {cat !== "All" && <Tag size={11} />}
                {cat}
              </button>
            );
          })}
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(item => (
            <NewsCard key={item.id} item={item} />
          ))}
        </div>

        {/* Disclaimer */}
        <div className="mt-12 text-center">
          <p className="text-xs text-slate-400 font-mono">
            News articles are for educational purposes. Stories are curated examples representative of real cybersecurity events.
          </p>
        </div>
      </div>
    </div>
  );
}
