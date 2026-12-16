"use client";

import Image from "next/image";
import {
  LayoutGrid,
  Fingerprint,
  CalendarClock,
  Sparkles,
  CalendarDays,
  Plus,
  ChevronDown,
  PlusCircle,
} from "lucide-react";
import { User } from "firebase/auth";
import { ActiveView, Brand } from "@/lib/types";
import { AuthCard } from "./AuthCard";

interface SidebarProps {
  brands: Brand[];
  activeBrand: Brand;
  activeView: ActiveView;
  user: User | null;
  authLoading: boolean;
  isFirebaseConfigured: boolean;
  authError: string;
  onSignIn: () => void;
  onSignOut: () => void;
  onSelectBrand: (id: string) => void;
  onSelectView: (view: ActiveView) => void;
  onOpenNewBrand: () => void;
  onNewCampaign: () => void;
}

const NAV_ITEMS: { id: ActiveView; label: string; icon: typeof LayoutGrid }[] = [
  { id: "overview", label: "Overview", icon: LayoutGrid },
  { id: "brand", label: "Brand DNA", icon: Fingerprint },
  { id: "planner", label: "AI Planner", icon: CalendarClock },
  { id: "studio", label: "Content Studio", icon: Sparkles },
  { id: "calendar", label: "Calendar", icon: CalendarDays },
];

export function Sidebar({
  brands,
  activeBrand,
  activeView,
  user,
  authLoading,
  isFirebaseConfigured,
  authError,
  onSignIn,
  onSignOut,
  onSelectBrand,
  onSelectView,
  onOpenNewBrand,
  onNewCampaign,
}: SidebarProps) {
  return (
    <aside className="w-[272px] shrink-0 bg-[var(--md-sys-color-surface-container)] px-4 py-5 flex flex-col justify-between border-r border-[var(--md-sys-color-outline-variant)]/70">
      <div className="space-y-5">
        {/* App Brand Header */}
        <div className="flex items-center gap-3 px-2">
          <Image
            src="/brandpulse-logo.jpg"
            alt="BrandPulse Studio Logo"
            width={36}
            height={36}
            className="rounded-xl shadow-xs"
          />
          <div>
            <div className="text-[17px] font-semibold tracking-tight text-[var(--md-sys-color-on-surface)] leading-tight">
              BrandPulse
            </div>
            <div className="text-[11px] font-medium text-[var(--md-sys-color-on-surface-variant)]">
              Studio · Material 3
            </div>
          </div>
        </div>

        {/* Brand Workspace Switcher */}
        <div className="space-y-1.5">
          <div className="px-2 text-[11px] font-medium uppercase tracking-wider text-[var(--md-sys-color-on-surface-variant)]">
            Brand Workspace
          </div>
          <div className="relative">
            <select
              id="brand-switcher"
              aria-label="เลือก Brand Workspace"
              value={activeBrand.id}
              onChange={(e) => onSelectBrand(e.target.value)}
              className="w-full appearance-none rounded-2xl bg-white border border-[var(--md-sys-color-outline-variant)] pl-3.5 pr-9 py-2.5 text-sm font-medium text-[var(--md-sys-color-on-surface)] focus:outline-none focus:border-[var(--md-sys-color-primary)] cursor-pointer shadow-2xs"
            >
              {brands.map((brand) => (
                <option key={brand.id} value={brand.id}>
                  {brand.emoji} {brand.name}
                </option>
              ))}
            </select>
            <ChevronDown className="w-4 h-4 text-[var(--md-sys-color-on-surface-variant)] pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
          </div>
          <button
            type="button"
            onClick={onOpenNewBrand}
            className="w-full flex items-center gap-2 px-3 py-1.5 text-xs font-medium text-[var(--md-sys-color-primary)] hover:bg-[#D3E3FD]/50 rounded-full transition-colors cursor-pointer"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            เพิ่ม Brand ใหม่
          </button>
        </div>

        {/* M3 Extended FAB */}
        <button
          id="fab-new-campaign"
          type="button"
          onClick={onNewCampaign}
          className="w-full flex items-center justify-center gap-2.5 py-3.5 px-5 rounded-2xl bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)] font-medium text-sm shadow-xs hover:shadow-md hover:brightness-97 transition-all cursor-pointer"
        >
          <Plus className="w-5 h-5" />
          New Campaign
        </button>

        {/* M3 Navigation Drawer Pill Items */}
        <nav aria-label="Main Navigation" className="space-y-1 pt-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                id={`nav-${item.id}`}
                type="button"
                onClick={() => onSelectView(item.id)}
                className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-full text-sm font-medium transition-colors cursor-pointer ${
                  isActive
                    ? "bg-[var(--md-sys-color-primary-container)] text-[var(--md-sys-color-on-primary-container)]"
                    : "text-[var(--md-sys-color-on-surface-variant)] hover:bg-[var(--md-sys-color-surface-container-high)]"
                }`}
              >
                <Icon className="w-[18px] h-[18px]" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      <AuthCard
        user={user}
        loading={authLoading}
        isFirebaseConfigured={isFirebaseConfigured}
        error={authError}
        onSignIn={onSignIn}
        onSignOut={onSignOut}
      />
    </aside>
  );
}
