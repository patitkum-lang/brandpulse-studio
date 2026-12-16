"use client";

import { Search, Sparkles } from "lucide-react";
import { ActiveView, Brand } from "@/lib/types";

interface TopBarProps {
  activeView: ActiveView;
  activeBrand: Brand;
  searchQuery: string;
  onSearchChange: (q: string) => void;
}

const VIEW_TITLES: Record<ActiveView, string> = {
  overview: "Overview",
  brand: "Brand DNA",
  planner: "AI Weekly Planner",
  studio: "Content Studio",
  calendar: "Content Calendar",
};

export function TopBar({
  activeView,
  activeBrand,
  searchQuery,
  onSearchChange,
}: TopBarProps) {
  return (
    <header className="h-[72px] shrink-0 px-7 flex items-center justify-between gap-4 bg-[var(--md-sys-color-surface)]/90 backdrop-blur-sm border-b border-[var(--md-sys-color-outline-variant)]/70">
      <div className="flex items-center gap-3 min-w-0">
        <h1 className="text-lg font-semibold text-[var(--md-sys-color-on-surface)] truncate">
          {VIEW_TITLES[activeView]}
        </h1>
        <span className="text-[var(--md-sys-color-outline-variant)]">/</span>
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-white border border-[var(--md-sys-color-outline-variant)] text-[var(--md-sys-color-on-surface)] truncate">
          <span>{activeBrand.emoji}</span>
          <span className="truncate">{activeBrand.name}</span>
        </span>
      </div>

      {/* M3 Search Pill */}
      <div className="flex items-center gap-3">
        <div className="relative w-72 hidden sm:block">
          <Search className="w-4 h-4 text-[var(--md-sys-color-on-surface-variant)] absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            id="global-search"
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="ค้นหาแคมเปญ, หัวข้อโพสต์..."
            className="w-full rounded-full bg-[var(--md-sys-color-surface-container-high)] pl-10 pr-4 py-2 text-sm text-[var(--md-sys-color-on-surface)] placeholder:text-[var(--md-sys-color-on-surface-variant)] focus:outline-none focus:bg-white focus:ring-2 focus:ring-[var(--md-sys-color-primary)]/30 transition-all"
          />
        </div>
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium bg-[#E8F0FE] text-[#0B57D0]">
          <Sparkles className="w-3.5 h-3.5" />
          Gemini Ready
        </span>
      </div>
    </header>
  );
}
