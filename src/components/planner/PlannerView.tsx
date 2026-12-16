"use client";

import { useState } from "react";
import { ArrowUpRight, Loader2, Sparkles, Trash2 } from "lucide-react";
import { generateCampaignPlan } from "@/lib/aiClient";
import { Brand, Post, STATUS_META } from "@/lib/types";

interface PlannerViewProps {
  brand: Brand;
  posts: Post[];
  onAddPosts: (posts: Post[]) => void;
  onOpenInStudio: (postId: string) => void;
  onDeletePost: (postId: string) => void;
}

export function PlannerView({
  brand,
  posts,
  onAddPosts,
  onOpenInStudio,
  onDeletePost,
}: PlannerViewProps) {
  const [campaignName, setCampaignName] = useState("");
  const [goal, setGoal] = useState("เพิ่มการรับรู้แบรนด์และชวนลูกค้าลองสินค้าใหม่");
  const [postCount, setPostCount] = useState(4);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!campaignName.trim() || loading) return;
    setLoading(true);
    setErrorMsg("");
    try {
      const { items } = await generateCampaignPlan(
        brand,
        campaignName.trim(),
        goal.trim(),
        postCount
      );
      const now = new Date().toISOString();
      const created: Post[] = items.map((item, idx) => ({
        id: `post-${Date.now()}-${idx}`,
        userId: brand.userId,
        brandId: brand.id,
        campaignName: campaignName.trim(),
        title: item.title,
        angle: item.angle,
        scheduledDate: item.scheduledDate,
        status: "idea",
        primaryPlatform: item.primaryPlatform,
        imagePrompt: item.imagePrompt,
        copies: {},
        createdAt: now,
        updatedAt: now,
      }));
      onAddPosts(created);
      setCampaignName("");
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : "ไม่สามารถสร้างแผนคอนเทนต์ได้"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* AI Campaign Generator Card */}
      <section className="m3-card p-7 space-y-5">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--md-sys-color-primary)]">
              <Sparkles className="w-4 h-4" />
              AI Pipeline ขั้นที่ 1 · Weekly Content Planner
            </div>
            <h2 className="text-xl font-semibold text-[var(--md-sys-color-on-surface)]">
              สร้างแผนคอนเทนต์รายสัปดาห์สำหรับ {brand.emoji} {brand.name}
            </h2>
            <p className="text-sm text-[var(--md-sys-color-on-surface-variant)]">
              ระบบจะส่ง Brand DNA + โจทย์แคมเปญให้ AI แตกเป็นไอเดียโพสต์พร้อมวันที่แนะนำและ Image Prompt
            </p>
          </div>
        </div>

        <form onSubmit={handleGenerate} className="grid grid-cols-1 md:grid-cols-12 gap-4">
          <div className="md:col-span-5">
            <label className="block text-xs font-medium text-[var(--md-sys-color-on-surface-variant)] mb-1.5">
              ชื่อแคมเปญ / หัวข้อประจำสัปดาห์ *
            </label>
            <input
              id="campaign-name-input"
              required
              type="text"
              value={campaignName}
              onChange={(e) => setCampaignName(e.target.value)}
              placeholder="เช่น โปรโมชันเมนูใหม่รับปีใหม่"
              className="w-full rounded-2xl border border-[var(--md-sys-color-outline-variant)] px-4 py-2.5 text-sm focus:outline-none focus:border-[var(--md-sys-color-primary)]"
            />
          </div>

          <div className="md:col-span-5">
            <label className="block text-xs font-medium text-[var(--md-sys-color-on-surface-variant)] mb-1.5">
              เป้าหมายแคมเปญ (Goal)
            </label>
            <input
              type="text"
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              className="w-full rounded-2xl border border-[var(--md-sys-color-outline-variant)] px-4 py-2.5 text-sm focus:outline-none focus:border-[var(--md-sys-color-primary)]"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-medium text-[var(--md-sys-color-on-surface-variant)] mb-1.5">
              จำนวนโพสต์
            </label>
            <select
              value={postCount}
              onChange={(e) => setPostCount(Number(e.target.value))}
              className="w-full rounded-2xl border border-[var(--md-sys-color-outline-variant)] px-3.5 py-2.5 text-sm bg-white focus:outline-none focus:border-[var(--md-sys-color-primary)]"
            >
              {[3, 4, 5, 6, 7].map((n) => (
                <option key={n} value={n}>
                  {n} โพสต์
                </option>
              ))}
            </select>
          </div>

          {errorMsg && (
            <div className="md:col-span-12 rounded-2xl bg-[#FCE8E6] text-[#B3261E] px-4 py-2.5 text-xs font-medium">
              ⚠️ {errorMsg}
            </div>
          )}

          <div className="md:col-span-12 flex justify-end pt-1">
            <button
              id="btn-generate-plan"
              type="submit"
              disabled={loading || !campaignName.trim()}
              className="m3-btn-filled px-6 py-2.5 text-sm font-medium inline-flex items-center gap-2 disabled:opacity-50 cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  กำลังสร้างแผนด้วย AI...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  สร้างแผนรายสัปดาห์ด้วย AI
                </>
              )}
            </button>
          </div>
        </form>
      </section>

      {/* Campaign Posts List */}
      <section className="space-y-3">
        <h3 className="text-base font-semibold text-[var(--md-sys-color-on-surface)] px-1">
          รายการโพสต์ทั้งหมด ({posts.length})
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {posts.map((post) => {
            const st = STATUS_META[post.status];
            return (
              <div
                key={post.id}
                className="m3-card m3-card-interactive p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-[var(--md-sys-color-primary)] truncate">
                      {post.campaignName}
                    </span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium ${st.bgClass}`}
                    >
                      {st.label}
                    </span>
                  </div>
                  <h4 className="text-base font-semibold text-[var(--md-sys-color-on-surface)]">
                    {post.title}
                  </h4>
                  <p className="text-xs text-[var(--md-sys-color-on-surface-variant)] leading-relaxed">
                    {post.angle}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-[var(--md-sys-color-outline-variant)]/60">
                  <span className="text-xs text-[var(--md-sys-color-on-surface-variant)]">
                    กำหนดลง: {post.scheduledDate} · {Object.keys(post.copies).length}/4 แพลตฟอร์ม
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => onDeletePost(post.id)}
                      aria-label="ลบโพสต์"
                      className="p-2 rounded-full text-[var(--md-sys-color-on-surface-variant)] hover:bg-[#FCE8E6] hover:text-[#B3261E] transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenInStudio(post.id)}
                      className="m3-btn-tonal px-3.5 py-1.5 text-xs font-medium inline-flex items-center gap-1 cursor-pointer"
                    >
                      เขียนแคปชัน
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
