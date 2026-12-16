"use client";

import { ArrowRight, CalendarClock, Fingerprint, Sparkles, CheckCircle2 } from "lucide-react";
import { ActiveView, Brand, Post, STATUS_META } from "@/lib/types";

interface OverviewViewProps {
  brands: Brand[];
  activeBrand: Brand;
  brandPosts: Post[];
  onNavigate: (view: ActiveView) => void;
  onSelectPost: (postId: string) => void;
}

export function OverviewView({
  brands,
  activeBrand,
  brandPosts,
  onNavigate,
  onSelectPost,
}: OverviewViewProps) {
  const readyCount = brandPosts.filter((p) => p.status === "ready").length;
  const publishedCount = brandPosts.filter((p) => p.status === "published").length;
  const draftCount = brandPosts.filter(
    (p) => p.status === "draft" || p.status === "idea"
  ).length;

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Hero Banner */}
      <section className="m3-card p-7 bg-gradient-to-br from-white via-white to-[#F0F4F9]">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D3E3FD] text-[#041E49] text-xs font-medium">
              <span>{activeBrand.emoji}</span>
              <span>Active Workspace · {activeBrand.industry}</span>
            </div>
            <h2 className="text-2xl font-semibold tracking-tight text-[var(--md-sys-color-on-surface)]">
              {activeBrand.name}
            </h2>
            <p className="text-sm text-[var(--md-sys-color-on-surface-variant)] max-w-2xl">
              โทนเสียง: {activeBrand.toneOfVoice}
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => onNavigate("planner")}
              className="m3-btn-filled px-5 py-2.5 text-sm font-medium inline-flex items-center gap-2 cursor-pointer"
            >
              <CalendarClock className="w-4 h-4" />
              วางแผนด้วย AI
            </button>
            <button
              type="button"
              onClick={() => onNavigate("brand")}
              className="m3-btn-outlined px-5 py-2.5 text-sm font-medium inline-flex items-center gap-2 cursor-pointer"
            >
              <Fingerprint className="w-4 h-4" />
              แก้ Brand DNA
            </button>
          </div>
        </div>
      </section>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        {[
          { label: "แบรนด์ทั้งหมด", value: brands.length, sub: "Workspaces" },
          { label: "โพสต์ของแบรนด์นี้", value: brandPosts.length, sub: "Total Posts" },
          { label: "กำลังร่าง (Idea/Draft)", value: draftCount, sub: "In Progress" },
          {
            label: "พร้อมลง / เผยแพร่แล้ว",
            value: readyCount + publishedCount,
            sub: `${readyCount} Ready · ${publishedCount} Live`,
          },
        ].map((metric) => (
          <div key={metric.label} className="m3-card p-5 space-y-1">
            <div className="text-xs font-medium text-[var(--md-sys-color-on-surface-variant)]">
              {metric.label}
            </div>
            <div className="text-3xl font-semibold text-[var(--md-sys-color-on-surface)]">
              {metric.value}
            </div>
            <div className="text-xs text-[var(--md-sys-color-on-surface-variant)]">
              {metric.sub}
            </div>
          </div>
        ))}
      </div>

      {/* Recent Posts */}
      <section className="m3-card p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-semibold text-[var(--md-sys-color-on-surface)]">
            โพสต์ล่าสุดของ {activeBrand.name}
          </h3>
          <button
            type="button"
            onClick={() => onNavigate("studio")}
            className="text-sm font-medium text-[var(--md-sys-color-primary)] hover:underline inline-flex items-center gap-1 cursor-pointer"
          >
            เปิด Content Studio <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {brandPosts.length === 0 ? (
          <div className="rounded-2xl bg-[var(--md-sys-color-surface-container-low)] p-8 text-center space-y-3">
            <Sparkles className="w-7 h-7 mx-auto text-[var(--md-sys-color-primary)]" />
            <p className="text-sm text-[var(--md-sys-color-on-surface-variant)]">
              ยังไม่มีโพสต์ในแบรนด์นี้ ลองใช้ AI Weekly Planner สร้างแผนคอนเทนต์แรกได้เลย
            </p>
            <button
              type="button"
              onClick={() => onNavigate("planner")}
              className="m3-btn-tonal px-4 py-2 text-sm font-medium cursor-pointer"
            >
              ไปที่ AI Planner
            </button>
          </div>
        ) : (
          <div className="divide-y divide-[var(--md-sys-color-outline-variant)]/60">
            {brandPosts.slice(0, 5).map((post) => {
              const status = STATUS_META[post.status];
              const copyCount = Object.keys(post.copies).length;
              return (
                <button
                  key={post.id}
                  type="button"
                  onClick={() => {
                    onSelectPost(post.id);
                    onNavigate("studio");
                  }}
                  className="w-full py-3.5 flex items-center justify-between gap-4 text-left hover:bg-[var(--md-sys-color-surface-container-low)] px-3 -mx-3 rounded-2xl transition-colors cursor-pointer"
                >
                  <div className="min-w-0 space-y-0.5">
                    <div className="text-sm font-medium text-[var(--md-sys-color-on-surface)] truncate">
                      {post.title}
                    </div>
                    <div className="text-xs text-[var(--md-sys-color-on-surface-variant)] truncate">
                      {post.campaignName} · นัดลง {post.scheduledDate}
                    </div>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="text-xs text-[var(--md-sys-color-on-surface-variant)] inline-flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#1E8E3E]" />
                      {copyCount}/4 แพลตฟอร์ม
                    </span>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${status.bgClass}`}
                    >
                      {status.label}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
