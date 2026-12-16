"use client";

import { ArrowRight, CalendarDays } from "lucide-react";
import { Post, PostStatus, STATUS_META } from "@/lib/types";

interface CalendarViewProps {
  posts: Post[];
  onUpdateStatus: (postId: string, status: PostStatus) => void;
  onOpenInStudio: (postId: string) => void;
}

const COLUMNS: PostStatus[] = ["idea", "draft", "ready", "published"];
const NEXT_STATUS: Record<PostStatus, PostStatus | null> = {
  idea: "draft",
  draft: "ready",
  ready: "published",
  published: null,
};

export function CalendarView({
  posts,
  onUpdateStatus,
  onOpenInStudio,
}: CalendarViewProps) {
  return (
    <div className="max-w-7xl mx-auto space-y-5">
      <div>
        <h2 className="text-xl font-semibold text-[var(--md-sys-color-on-surface)]">
          Content Pipeline & Schedule
        </h2>
        <p className="text-sm text-[var(--md-sys-color-on-surface-variant)]">
          ติดตามความคืบหน้าคอนเทนต์ตั้งแต่ Idea ➔ Draft ➔ Ready ➔ Published
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 items-start">
        {COLUMNS.map((status) => {
          const meta = STATUS_META[status];
          const colPosts = posts
            .filter((p) => p.status === status)
            .sort((a, b) => a.scheduledDate.localeCompare(b.scheduledDate));
          const next = NEXT_STATUS[status];

          return (
            <div
              key={status}
              className="rounded-[24px] bg-[var(--md-sys-color-surface-container-low)] border border-[var(--md-sys-color-outline-variant)]/70 p-4 space-y-3"
            >
              <div className="flex items-center justify-between px-1">
                <div className="flex items-center gap-2">
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: meta.dotColor }}
                  />
                  <span className="text-sm font-semibold text-[var(--md-sys-color-on-surface)]">
                    {meta.label}
                  </span>
                </div>
                <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-white text-[var(--md-sys-color-on-surface-variant)]">
                  {colPosts.length}
                </span>
              </div>

              <div className="space-y-3">
                {colPosts.length === 0 ? (
                  <div className="rounded-2xl border border-dashed border-[var(--md-sys-color-outline-variant)] p-5 text-center text-xs text-[var(--md-sys-color-on-surface-variant)]">
                    ยังไม่มีโพสต์ในสถานะนี้
                  </div>
                ) : (
                  colPosts.map((post) => (
                    <div
                      key={post.id}
                      className="rounded-2xl bg-white border border-[var(--md-sys-color-outline-variant)] p-4 space-y-2.5 shadow-2xs"
                    >
                      <div className="flex items-center gap-1.5 text-[11px] font-medium text-[var(--md-sys-color-on-surface-variant)]">
                        <CalendarDays className="w-3.5 h-3.5" />
                        <span>{post.scheduledDate}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => onOpenInStudio(post.id)}
                        className="text-left text-sm font-semibold text-[var(--md-sys-color-on-surface)] hover:text-[var(--md-sys-color-primary)] transition-colors cursor-pointer"
                      >
                        {post.title}
                      </button>
                      <div className="text-xs text-[var(--md-sys-color-on-surface-variant)] truncate">
                        {post.campaignName}
                      </div>
                      {next && (
                        <button
                          type="button"
                          onClick={() => onUpdateStatus(post.id, next)}
                          className="w-full m3-btn-outlined py-1.5 px-3 text-xs font-medium inline-flex items-center justify-center gap-1 cursor-pointer"
                        >
                          ย้ายไป {STATUS_META[next].label}
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
