"use client";

import { Check, Copy, Loader2, Sparkles } from "lucide-react";
import { RewriteMode } from "@/lib/types";

interface CaptionActionsProps {
  hasCaption: boolean;
  generating: boolean;
  rewriting: RewriteMode | null;
  copied: boolean;
  onGenerateAll: () => void;
  onCopy: () => void;
  onRewrite: (mode: RewriteMode) => void;
}

const REWRITE_CHIPS: { mode: RewriteMode; label: string }[] = [
  { mode: "punchier", label: "Make it punchier" },
  { mode: "cta", label: "Add call to action" },
  { mode: "shorten", label: "Shorten" },
  { mode: "brand_audit", label: "Brand Voice Audit" },
];

export function CaptionActions({
  hasCaption,
  generating,
  rewriting,
  copied,
  onGenerateAll,
  onCopy,
  onRewrite,
}: CaptionActionsProps) {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <button
          id="btn-generate-copies"
          type="button"
          disabled={generating}
          onClick={onGenerateAll}
          className="m3-btn-filled px-5 py-2.5 text-sm font-medium inline-flex items-center gap-2 disabled:opacity-60 cursor-pointer"
        >
          {generating ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              กำลังสร้าง 4 แพลตฟอร์ม...
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4" />
              Generate with Gemini
            </>
          )}
        </button>

        <button
          type="button"
          disabled={!hasCaption}
          onClick={onCopy}
          className="m3-btn-outlined px-4 py-2.5 text-sm font-medium inline-flex items-center gap-2 disabled:opacity-40 cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4 text-[#1E8E3E]" />
              คัดลอกแล้ว
            </>
          ) : (
            <>
              <Copy className="w-4 h-4" />
              Copy
            </>
          )}
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[var(--md-sys-color-outline-variant)]/60">
        {REWRITE_CHIPS.map((chip) => (
          <button
            key={chip.mode}
            type="button"
            disabled={!hasCaption || rewriting !== null}
            onClick={() => onRewrite(chip.mode)}
            className="m3-btn-outlined px-3.5 py-1.5 text-xs font-medium inline-flex items-center gap-1.5 disabled:opacity-40 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-[var(--md-sys-color-primary)]" />
            {rewriting === chip.mode ? "กำลังปรับ..." : chip.label}
          </button>
        ))}
      </div>
    </div>
  );
}
