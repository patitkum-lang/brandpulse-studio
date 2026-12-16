"use client";

import { useState } from "react";
import { Sparkles } from "lucide-react";
import {
  Brand,
  PlatformCopy,
  PlatformKey,
  Post,
  PostStatus,
  STATUS_META,
} from "@/lib/types";
import { CaptionEditor } from "./CaptionEditor";

interface ContentStudioViewProps {
  brand: Brand;
  posts: Post[];
  selectedPostId: string;
  onSelectPost: (postId: string) => void;
  onUpdatePostStatus: (postId: string, status: PostStatus) => void;
  onUpdatePostCopy: (
    postId: string,
    platform: PlatformKey,
    copy: PlatformCopy
  ) => void;
  onUpdatePost: (postId: string, patch: Partial<Post>) => void;
  onGoToPlanner: () => void;
}

const FILTERS: { id: "all" | PostStatus; label: string }[] = [
  { id: "all", label: "All" },
  { id: "idea", label: "Idea" },
  { id: "draft", label: "Draft" },
  { id: "ready", label: "Ready" },
  { id: "published", label: "Published" },
];

export function ContentStudioView({
  brand,
  posts,
  selectedPostId,
  onSelectPost,
  onUpdatePostStatus,
  onUpdatePostCopy,
  onUpdatePost,
  onGoToPlanner,
}: ContentStudioViewProps) {
  const [statusFilter, setStatusFilter] = useState<"all" | PostStatus>("all");

  const filteredPosts =
    statusFilter === "all"
      ? posts
      : posts.filter((p) => p.status === statusFilter);

  const selectedPost =
    filteredPosts.find((p) => p.id === selectedPostId) ??
    posts.find((p) => p.id === selectedPostId) ??
    filteredPosts[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start max-w-7xl mx-auto">
      {/* Left Pane: Weekly Posts List */}
      <section className="lg:col-span-4 space-y-4">
        <div className="flex items-center justify-between px-1">
          <h2 className="text-base font-semibold text-[var(--md-sys-color-on-surface)]">
            Weekly Posts ({filteredPosts.length})
          </h2>
        </div>

        {/* M3 Filter Chips */}
        <div className="flex flex-wrap gap-1.5">
          {FILTERS.map((f) => {
            const active = statusFilter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setStatusFilter(f.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? "bg-[var(--md-sys-color-primary-container)] text-[var(--md-sys-color-on-primary-container)]"
                    : "bg-white border border-[var(--md-sys-color-outline-variant)] text-[var(--md-sys-color-on-surface-variant)] hover:bg-[var(--md-sys-color-surface-container-low)]"
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        {/* Post Cards */}
        <div className="space-y-3">
          {filteredPosts.length === 0 ? (
            <div className="m3-card p-6 text-center space-y-3">
              <Sparkles className="w-6 h-6 mx-auto text-[var(--md-sys-color-primary)]" />
              <p className="text-xs text-[var(--md-sys-color-on-surface-variant)]">
                ไม่พบโพสต์ในหมวดนี้ ลองสร้างแผนใหม่ใน AI Planner
              </p>
              <button
                type="button"
                onClick={onGoToPlanner}
                className="m3-btn-tonal px-4 py-1.5 text-xs font-medium cursor-pointer"
              >
                เปิด AI Planner
              </button>
            </div>
          ) : (
            filteredPosts.map((post) => {
              const isSelected = selectedPost?.id === post.id;
              const st = STATUS_META[post.status];
              return (
                <button
                  key={post.id}
                  type="button"
                  onClick={() => onSelectPost(post.id)}
                  className={`w-full text-left p-4 rounded-3xl border transition-all cursor-pointer space-y-2 ${
                    isSelected
                      ? "bg-white border-[var(--md-sys-color-primary)] ring-2 ring-[#D3E3FD] shadow-xs"
                      : "bg-white border-[var(--md-sys-color-outline-variant)] hover:border-[#b8c9e8]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-medium text-[var(--md-sys-color-on-surface-variant)] truncate">
                      {post.campaignName}
                    </span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium shrink-0 ${st.bgClass}`}
                    >
                      {st.label}
                    </span>
                  </div>
                  <div className="text-sm font-semibold text-[var(--md-sys-color-on-surface)] line-clamp-1">
                    {post.title}
                  </div>
                  <p className="text-xs text-[var(--md-sys-color-on-surface-variant)] line-clamp-2 leading-relaxed">
                    {post.angle}
                  </p>
                  <div className="text-[11px] text-[var(--md-sys-color-on-surface-variant)] pt-1">
                    {post.scheduledDate} · {Object.keys(post.copies).length}/4 แพลตฟอร์ม
                  </div>
                </button>
              );
            })
          )}
        </div>
      </section>

      {/* Right Pane: Multi-Platform Caption Studio */}
      <section className="lg:col-span-8">
        {selectedPost ? (
          <CaptionEditor
            brand={brand}
            post={selectedPost}
            onUpdateStatus={(status) =>
              onUpdatePostStatus(selectedPost.id, status)
            }
            onUpdateCopy={(platform, copy) =>
              onUpdatePostCopy(selectedPost.id, platform, copy)
            }
            onUpdateAllCopies={(copies) =>
              onUpdatePost(selectedPost.id, {
                copies,
                status:
                  selectedPost.status === "idea" ? "draft" : selectedPost.status,
              })
            }
          />
        ) : (
          <div className="m3-card p-12 text-center text-sm text-[var(--md-sys-color-on-surface-variant)]">
            เลือกโพสต์ทางซ้าย หรือไปที่ AI Planner เพื่อสร้างโพสต์แรก
          </div>
        )}
      </section>
    </div>
  );
}
