"use client";

import { useEffect, useState } from "react";
import { Check, Plus, Save, X } from "lucide-react";
import { Brand } from "@/lib/types";

interface BrandDnaViewProps {
  brand: Brand;
  onUpdateBrand: (brandId: string, patch: Partial<Brand>) => void;
  onOpenNewBrand: () => void;
}

export function BrandDnaView({
  brand,
  onUpdateBrand,
  onOpenNewBrand,
}: BrandDnaViewProps) {
  const [name, setName] = useState(brand.name);
  const [emoji, setEmoji] = useState(brand.emoji);
  const [industry, setIndustry] = useState(brand.industry);
  const [targetAudience, setTargetAudience] = useState(brand.targetAudience);
  const [toneOfVoice, setToneOfVoice] = useState(brand.toneOfVoice);
  const [keyMessages, setKeyMessages] = useState<string[]>(brand.keyMessages);
  const [avoidWords, setAvoidWords] = useState<string[]>(brand.avoidWords);
  const [newKeyMsg, setNewKeyMsg] = useState("");
  const [newAvoidWord, setNewAvoidWord] = useState("");
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    setName(brand.name);
    setEmoji(brand.emoji);
    setIndustry(brand.industry);
    setTargetAudience(brand.targetAudience);
    setToneOfVoice(brand.toneOfVoice);
    setKeyMessages(brand.keyMessages);
    setAvoidWords(brand.avoidWords);
  }, [brand]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateBrand(brand.id, {
      name: name.trim() || brand.name,
      emoji: emoji.trim() || "✨",
      industry: industry.trim(),
      targetAudience: targetAudience.trim(),
      toneOfVoice: toneOfVoice.trim(),
      keyMessages,
      avoidWords,
    });
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-[var(--md-sys-color-on-surface)]">
            Brand DNA Profile
          </h2>
          <p className="text-sm text-[var(--md-sys-color-on-surface-variant)]">
            AI จะอ่านข้อมูลชุดนี้ทุกครั้งที่วางแผนคอนเทนต์และเขียนแคปชัน เพื่อให้โทนเสียงสม่ำเสมอทุกแพลตฟอร์ม
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenNewBrand}
          className="m3-btn-tonal px-4 py-2.5 text-sm font-medium inline-flex items-center gap-2 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          สร้างแบรนด์ใหม่
        </button>
      </div>

      <form onSubmit={handleSave} className="m3-card p-7 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-medium text-[var(--md-sys-color-on-surface-variant)] mb-1.5">
              สัญลักษณ์ (Emoji)
            </label>
            <input
              type="text"
              value={emoji}
              onChange={(e) => setEmoji(e.target.value)}
              className="w-full rounded-2xl border border-[var(--md-sys-color-outline-variant)] px-4 py-2.5 text-lg text-center focus:outline-none focus:border-[var(--md-sys-color-primary)]"
            />
          </div>
          <div className="md:col-span-3">
            <label className="block text-xs font-medium text-[var(--md-sys-color-on-surface-variant)] mb-1.5">
              ชื่อแบรนด์
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-2xl border border-[var(--md-sys-color-outline-variant)] px-4 py-2.5 text-sm focus:outline-none focus:border-[var(--md-sys-color-primary)]"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-[var(--md-sys-color-on-surface-variant)] mb-1.5">
            ธุรกิจ / สินค้าและบริการ
          </label>
          <input
            type="text"
            value={industry}
            onChange={(e) => setIndustry(e.target.value)}
            className="w-full rounded-2xl border border-[var(--md-sys-color-outline-variant)] px-4 py-2.5 text-sm focus:outline-none focus:border-[var(--md-sys-color-primary)]"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs font-medium text-[var(--md-sys-color-on-surface-variant)] mb-1.5">
              กลุ่มเป้าหมายหลัก (Target Audience)
            </label>
            <textarea
              rows={3}
              value={targetAudience}
              onChange={(e) => setTargetAudience(e.target.value)}
              className="w-full rounded-2xl border border-[var(--md-sys-color-outline-variant)] px-4 py-3 text-sm focus:outline-none focus:border-[var(--md-sys-color-primary)]"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[var(--md-sys-color-on-surface-variant)] mb-1.5">
              โทนเสียงของแบรนด์ (Tone of Voice)
            </label>
            <textarea
              rows={3}
              value={toneOfVoice}
              onChange={(e) => setToneOfVoice(e.target.value)}
              className="w-full rounded-2xl border border-[var(--md-sys-color-outline-variant)] px-4 py-3 text-sm focus:outline-none focus:border-[var(--md-sys-color-primary)]"
            />
          </div>
        </div>

        {/* Key Messages Chips */}
        <div className="space-y-2.5">
          <label className="block text-xs font-medium text-[var(--md-sys-color-on-surface-variant)]">
            จุดขาย / Key Messages ที่อยากให้ AI เน้น
          </label>
          <div className="flex flex-wrap gap-2">
            {keyMessages.map((msg, idx) => (
              <span
                key={`${msg}-${idx}`}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium bg-[#E8F0FE] text-[#041E49]"
              >
                {msg}
                <button
                  type="button"
                  onClick={() =>
                    setKeyMessages((prev) => prev.filter((_, i) => i !== idx))
                  }
                  className="hover:text-[#B3261E] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </span>
            ))}
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              value={newKeyMsg}
              onChange={(e) => setNewKeyMsg(e.target.value)}
              placeholder="เพิ่มจุดขาย เช่น ส่งฟรีทั่วไทยใน 24 ชม."
              className="flex-1 rounded-full border border-[var(--md-sys-color-outline-variant)] px-4 py-2 text-sm focus:outline-none focus:border-[var(--md-sys-color-primary)]"
            />
            <button
              type="button"
              onClick={() => {
                if (!newKeyMsg.trim()) return;
                setKeyMessages((prev) => [...prev, newKeyMsg.trim()]);
                setNewKeyMsg("");
              }}
              className="m3-btn-outlined px-4 py-2 text-xs font-medium cursor-pointer"
            >
              เพิ่ม
            </button>
          </div>
        </div>

        {/* Avoid Words Chips */}
        <div className="space-y-2.5">
          <label className="block text-xs font-medium text-[var(--md-sys-color-on-surface-variant)]">
            คำต้องห้าม / สไตล์ที่ไม่อยากให้ใช้ (Avoid Words)
          </label>
          <div className="flex flex-wrap gap-2">
            {avoidWords.map((word, idx) => (
              <span
                key={`${word}-${idx}`}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium bg-[#FCE8E6] text-[#B3261E]"
              >
                {word}
                <button
                  type="button"
                  onClick={() =>
                    setAvoidWords((prev) => prev.filter((_, i) => i !== idx))
                  }
                  className="hover:opacity-70 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </span>
            ))}
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              value={newAvoidWord}
              onChange={(e) => setNewAvoidWord(e.target.value)}
              placeholder="เพิ่มคำต้องห้าม เช่น ลดกระหน่ำ"
              className="flex-1 rounded-full border border-[var(--md-sys-color-outline-variant)] px-4 py-2 text-sm focus:outline-none focus:border-[var(--md-sys-color-primary)]"
            />
            <button
              type="button"
              onClick={() => {
                if (!newAvoidWord.trim()) return;
                setAvoidWords((prev) => [...prev, newAvoidWord.trim()]);
                setNewAvoidWord("");
              }}
              className="m3-btn-outlined px-4 py-2 text-xs font-medium cursor-pointer"
            >
              เพิ่ม
            </button>
          </div>
        </div>

        <div className="pt-2 flex items-center justify-end gap-3">
          {savedNotice && (
            <span className="text-xs font-medium text-[#137333] inline-flex items-center gap-1">
              <Check className="w-4 h-4" /> บันทึก Brand DNA แล้ว
            </span>
          )}
          <button
            type="submit"
            className="m3-btn-filled px-6 py-2.5 text-sm font-medium inline-flex items-center gap-2 cursor-pointer"
          >
            <Save className="w-4 h-4" />
            บันทึก Brand DNA
          </button>
        </div>
      </form>
    </div>
  );
}
