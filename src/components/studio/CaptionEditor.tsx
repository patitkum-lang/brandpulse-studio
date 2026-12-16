"use client";

import { useState } from "react";
import { Image as ImageIcon } from "lucide-react";
import { generatePlatformCopies, rewriteCaption } from "@/lib/aiClient";
import {
  Brand,
  PLATFORMS,
  PlatformCopy,
  PlatformKey,
  Post,
  PostStatus,
  RewriteMode,
  STATUS_META,
} from "@/lib/types";
import { CaptionActions } from "./CaptionActions";

interface CaptionEditorProps {
  brand: Brand;
  post: Post;
  onUpdateStatus: (status: PostStatus) => void;
  onUpdateCopy: (platform: PlatformKey, copy: PlatformCopy) => void;
  onUpdateAllCopies: (copies: Record<PlatformKey, PlatformCopy>) => void;
}

export function CaptionEditor({
  brand,
  post,
  onUpdateStatus,
  onUpdateCopy,
  onUpdateAllCopies,
}: CaptionEditorProps) {
  const [platform, setPlatform] = useState<PlatformKey>(post.primaryPlatform);
  const [generating, setGenerating] = useState(false);
  const [rewriting, setRewriting] = useState<RewriteMode | null>(null);
  const [aiNote, setAiNote] = useState<string>("");
  const [copied, setCopied] = useState(false);

  const currentCopy: PlatformCopy = post.copies[platform] ?? {
    caption: "",
    hashtags: [],
    cta: "",
    updatedAt: "",
  };
  const platformMeta = PLATFORMS.find((p) => p.key === platform) ?? PLATFORMS[0];

  const handleGenerateAll = async () => {
    setGenerating(true);
    setAiNote("");
    try {
      const { copies, model } = await generatePlatformCopies(brand, post);
      onUpdateAllCopies(copies);
      setAiNote(`✨ สร้างแคปชันครบ 4 แพลตฟอร์มด้วย ${model} เรียบร้อยแล้ว`);
    } catch (err) {
      setAiNote(
        `⚠️ ${err instanceof Error ? err.message : "ไม่สามารถเรียก Gemini API ได้"}`
      );
    } finally {
      setGenerating(false);
    }
  };

  const handleRewrite = async (mode: RewriteMode) => {
    if (!currentCopy.caption.trim() || rewriting) return;
    setRewriting(mode);
    try {
      const res = await rewriteCaption(
        brand,
        platform,
        currentCopy.caption,
        mode
      );
      if (mode !== "brand_audit") {
        onUpdateCopy(platform, {
          ...currentCopy,
          caption: res.caption,
          updatedAt: new Date().toISOString(),
        });
      }
      setAiNote(`✨ ${res.note} (${res.model})`);
    } catch (err) {
      setAiNote(
        `⚠️ ${err instanceof Error ? err.message : "ไม่สามารถปรับแก้แคปชันได้"}`
      );
    } finally {
      setRewriting(null);
    }
  };

  const handleCopyText = async () => {
    const full = [
      currentCopy.caption,
      currentCopy.cta ? `\n${currentCopy.cta}` : "",
      currentCopy.hashtags.length ? `\n${currentCopy.hashtags.join(" ")}` : "",
    ]
      .join("")
      .trim();
    if (!full) return;
    await navigator.clipboard.writeText(full);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="m3-card overflow-hidden">
      {/* M3 Platform Tabs */}
      <div className="grid grid-cols-4 border-b border-[var(--md-sys-color-outline-variant)] bg-white">
        {PLATFORMS.map((p) => {
          const active = p.key === platform;
          const hasCopy = Boolean(post.copies[p.key]?.caption);
          return (
            <button
              key={p.key}
              type="button"
              onClick={() => {
                setPlatform(p.key);
                setAiNote("");
              }}
              className={`relative py-4 px-3 text-sm font-medium transition-colors cursor-pointer flex items-center justify-center gap-2 ${
                active
                  ? "text-[var(--md-sys-color-primary)]"
                  : "text-[var(--md-sys-color-on-surface-variant)] hover:bg-[var(--md-sys-color-surface-container-low)]"
              }`}
            >
              <span>{p.label}</span>
              {hasCopy && (
                <span className="w-1.5 h-1.5 rounded-full bg-[#1E8E3E]" />
              )}
              {active && (
                <span className="absolute bottom-0 left-4 right-4 h-[3px] rounded-t-full bg-[var(--md-sys-color-primary)]" />
              )}
            </button>
          );
        })}
      </div>

      <div className="p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[var(--md-sys-color-surface-container-low)] px-4 py-3">
          <div className="min-w-0">
            <div className="text-sm font-semibold text-[var(--md-sys-color-on-surface)] truncate">
              {post.title}
            </div>
            <div className="text-xs text-[var(--md-sys-color-on-surface-variant)]">
              {platformMeta.label} · กำหนดลง {post.scheduledDate}
            </div>
          </div>
          <select
            aria-label="สถานะโพสต์"
            value={post.status}
            onChange={(e) => onUpdateStatus(e.target.value as PostStatus)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-medium cursor-pointer focus:outline-none ${STATUS_META[post.status].bgClass}`}
          >
            {(Object.keys(STATUS_META) as PostStatus[]).map((st) => (
              <option key={st} value={st}>
                {STATUS_META[st].label}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <textarea
            id="caption-textarea"
            rows={7}
            value={currentCopy.caption}
            onChange={(e) =>
              onUpdateCopy(platform, {
                ...currentCopy,
                caption: e.target.value,
                updatedAt: new Date().toISOString(),
              })
            }
            placeholder={`ยังไม่มีแคปชันสำหรับ ${platformMeta.label} — กด "Generate with Gemini" ด้านล่างเพื่อสร้างครบทั้ง 4 แพลตฟอร์มพร้อมกัน`}
            className="w-full rounded-2xl border border-[var(--md-sys-color-outline-variant)] p-4 text-sm leading-relaxed text-[var(--md-sys-color-on-surface)] focus:outline-none focus:border-[var(--md-sys-color-primary)] resize-y"
          />
          <div className="flex items-center justify-between text-xs text-[var(--md-sys-color-on-surface-variant)] px-1">
            <span>CTA: {currentCopy.cta || "ยังไม่ได้ระบุ Call-to-Action"}</span>
            <span>
              {currentCopy.caption.length} / {platformMeta.maxChars} ตัวอักษร
            </span>
          </div>
        </div>

        {currentCopy.hashtags.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {currentCopy.hashtags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 rounded-full text-xs font-medium bg-[var(--md-sys-color-surface-container)] text-[var(--md-sys-color-on-surface-variant)]"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        <div className="rounded-2xl border border-[var(--md-sys-color-outline-variant)] p-3.5 flex items-start gap-3 bg-[#FAFBFD]">
          <div className="p-2 rounded-xl bg-[#D3E3FD] text-[#041E49] shrink-0">
            <ImageIcon className="w-4 h-4" />
          </div>
          <div className="min-w-0 flex-1 space-y-0.5">
            <div className="text-xs font-semibold text-[var(--md-sys-color-on-surface)]">
              Visual / Image Prompt (สำหรับ Whisk / Nano Banana)
            </div>
            <p className="text-xs text-[var(--md-sys-color-on-surface-variant)] leading-relaxed">
              {post.imagePrompt}
            </p>
          </div>
        </div>

        {aiNote && (
          <div className="rounded-2xl bg-[#E8F0FE] text-[#041E49] px-4 py-2.5 text-xs font-medium">
            {aiNote}
          </div>
        )}

        <CaptionActions
          hasCaption={Boolean(currentCopy.caption.trim())}
          generating={generating}
          rewriting={rewriting}
          copied={copied}
          onGenerateAll={handleGenerateAll}
          onCopy={handleCopyText}
          onRewrite={handleRewrite}
        />
      </div>
    </div>
  );
}
