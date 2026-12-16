"use client";

import { Cloud, LogIn, LogOut } from "lucide-react";
import { User } from "firebase/auth";

interface AuthCardProps {
  user: User | null;
  loading: boolean;
  isFirebaseConfigured: boolean;
  error: string;
  onSignIn: () => void;
  onSignOut: () => void;
}

export function AuthCard({
  user,
  loading,
  isFirebaseConfigured,
  error,
  onSignIn,
  onSignOut,
}: AuthCardProps) {
  if (loading) {
    return (
      <div className="rounded-2xl bg-white/80 border border-[var(--md-sys-color-outline-variant)] p-3.5 text-xs text-[var(--md-sys-color-on-surface-variant)]">
        กำลังตรวจสอบสถานะบัญชี...
      </div>
    );
  }

  if (user) {
    return (
      <div className="rounded-2xl bg-white border border-[var(--md-sys-color-outline-variant)] p-3.5 space-y-2.5">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-full bg-[#D3E3FD] text-[#041E49] flex items-center justify-center text-xs font-semibold shrink-0">
            {(user.displayName || user.email || "U").slice(0, 1).toUpperCase()}
          </div>
          <div className="min-w-0 flex-1">
            <div className="text-xs font-semibold text-[var(--md-sys-color-on-surface)] truncate">
              {user.displayName || "Creator"}
            </div>
            <div className="text-[11px] text-[var(--md-sys-color-on-surface-variant)] truncate">
              {user.email}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between pt-1 border-t border-[var(--md-sys-color-outline-variant)]/60">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#137333]">
            <Cloud className="w-3.5 h-3.5" />
            Firebase Live
          </span>
          <button
            type="button"
            onClick={onSignOut}
            className="text-[11px] font-medium text-[var(--md-sys-color-on-surface-variant)] hover:text-[#B3261E] inline-flex items-center gap-1 cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            ออก
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl bg-white/90 border border-[var(--md-sys-color-outline-variant)] p-3.5 space-y-2.5">
      <div className="flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-[#F9AB00]" />
        <span className="text-xs font-semibold text-[var(--md-sys-color-on-surface)]">
          {isFirebaseConfigured ? "Firebase Ready (Guest)" : "Local Demo Mode"}
        </span>
      </div>

      {isFirebaseConfigured ? (
        <button
          id="btn-google-signin"
          type="button"
          onClick={onSignIn}
          className="w-full m3-btn-outlined py-2 px-3 text-xs font-medium inline-flex items-center justify-center gap-2 cursor-pointer"
        >
          <LogIn className="w-3.5 h-3.5 text-[var(--md-sys-color-primary)]" />
          Sign in with Google
        </button>
      ) : (
        <p className="text-[11px] text-[var(--md-sys-color-on-surface-variant)] leading-relaxed">
          ข้อมูลเก็บในเครื่องอัตโนมัติ
        </p>
      )}

      {error && (
        <p className="text-[11px] text-[#B3261E] leading-snug break-words">
          {error}
        </p>
      )}
    </div>
  );
}
