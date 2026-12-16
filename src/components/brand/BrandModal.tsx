"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { Brand } from "@/lib/types";

interface BrandModalProps {
  open: boolean;
  onClose: () => void;
  onCreate: (
    input: Omit<Brand, "id" | "userId" | "createdAt" | "updatedAt">
  ) => void;
}

export function BrandModal({ open, onClose, onCreate }: BrandModalProps) {
  const [name, setName] = useState("");
  const [emoji, setEmoji] = useState("🚀");
  const [industry, setIndustry] = useState("");
  const [targetAudience, setTargetAudience] = useState("");
  const [toneOfVoice, setToneOfVoice] = useState("เป็นกันเอง ชัดเจน และน่าเชื่อถือ");
  const [keyMessage, setKeyMessage] = useState("");

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onCreate({
      name: name.trim(),
      emoji: emoji.trim() || "🚀",
      color: "#0B57D0",
      industry: industry.trim() || "General Business",
      targetAudience: targetAudience.trim() || "คนรุ่นใหม่และวัยทำงาน",
      toneOfVoice: toneOfVoice.trim(),
      keyMessages: keyMessage.trim() ? [keyMessage.trim()] : [],
      avoidWords: [],
    });
    setName("");
    setIndustry("");
    setTargetAudience("");
    setKeyMessage("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 backdrop-blur-[2px] p-4">
      <div className="w-full max-w-lg rounded-[28px] bg-white p-7 shadow-xl space-y-5">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-[var(--md-sys-color-on-surface)]">
            สร้าง Brand Workspace ใหม่
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full hover:bg-[var(--md-sys-color-surface-container)] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-4 gap-3">
            <div>
              <label className="block text-xs font-medium text-[var(--md-sys-color-on-surface-variant)] mb-1">
                Emoji
              </label>
              <input
                type="text"
                value={emoji}
                onChange={(e) => setEmoji(e.target.value)}
                className="w-full rounded-2xl border border-[var(--md-sys-color-outline-variant)] px-3 py-2.5 text-center text-lg"
              />
            </div>
            <div className="col-span-3">
              <label className="block text-xs font-medium text-[var(--md-sys-color-on-surface-variant)] mb-1">
                ชื่อแบรนด์ *
              </label>
              <input
                required
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="เช่น Matcha Lab Bangkok"
                className="w-full rounded-2xl border border-[var(--md-sys-color-outline-variant)] px-4 py-2.5 text-sm focus:outline-none focus:border-[var(--md-sys-color-primary)]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[var(--md-sys-color-on-surface-variant)] mb-1">
              ประเภทธุรกิจ / สินค้า
            </label>
            <input
              type="text"
              value={industry}
              onChange={(e) => setIndustry(e.target.value)}
              placeholder="เช่น คาเฟ่มัทฉะพรีเมียม / คอร์สออนไลน์"
              className="w-full rounded-2xl border border-[var(--md-sys-color-outline-variant)] px-4 py-2.5 text-sm focus:outline-none focus:border-[var(--md-sys-color-primary)]"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[var(--md-sys-color-on-surface-variant)] mb-1">
              กลุ่มเป้าหมาย
            </label>
            <input
              type="text"
              value={targetAudience}
              onChange={(e) => setTargetAudience(e.target.value)}
              placeholder="เช่น คนทำงานสายสุขภาพ อายุ 25–35 ปี"
              className="w-full rounded-2xl border border-[var(--md-sys-color-outline-variant)] px-4 py-2.5 text-sm focus:outline-none focus:border-[var(--md-sys-color-primary)]"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[var(--md-sys-color-on-surface-variant)] mb-1">
              จุดขายหลัก (Key Message)
            </label>
            <input
              type="text"
              value={keyMessage}
              onChange={(e) => setKeyMessage(e.target.value)}
              placeholder="เช่น นำเข้าผงมัทฉะเกรดพิธีการจากอูจิ 100%"
              className="w-full rounded-2xl border border-[var(--md-sys-color-outline-variant)] px-4 py-2.5 text-sm focus:outline-none focus:border-[var(--md-sys-color-primary)]"
            />
          </div>

          <div className="flex justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="m3-btn-outlined px-5 py-2.5 text-sm font-medium cursor-pointer"
            >
              ยกเลิก
            </button>
            <button
              type="submit"
              className="m3-btn-filled px-5 py-2.5 text-sm font-medium cursor-pointer"
            >
              สร้างแบรนด์
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
