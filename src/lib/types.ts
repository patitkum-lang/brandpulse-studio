export type PlatformKey = "facebook" | "instagram" | "x" | "linkedin";

export type PostStatus = "idea" | "draft" | "ready" | "published";

export type ActiveView = "overview" | "brand" | "planner" | "studio" | "calendar";

export type RewriteMode = "punchier" | "cta" | "shorten" | "brand_audit";

export interface PlatformCopy {
  caption: string;
  hashtags: string[];
  cta: string;
  updatedAt: string;
}

export interface Brand {
  id: string;
  userId: string;
  name: string;
  emoji: string;
  color: string;
  industry: string;
  targetAudience: string;
  toneOfVoice: string;
  keyMessages: string[];
  avoidWords: string[];
  createdAt: string;
  updatedAt: string;
}

export interface Post {
  id: string;
  userId: string;
  brandId: string;
  campaignName: string;
  title: string;
  angle: string;
  scheduledDate: string; // YYYY-MM-DD
  status: PostStatus;
  primaryPlatform: PlatformKey;
  imagePrompt: string;
  copies: Partial<Record<PlatformKey, PlatformCopy>>;
  createdAt: string;
  updatedAt: string;
}

export interface PlatformMeta {
  key: PlatformKey;
  label: string;
  shortLabel: string;
  color: string;
  bgClass: string;
  maxChars: number;
}

export const PLATFORMS: PlatformMeta[] = [
  {
    key: "facebook",
    label: "Facebook",
    shortLabel: "FB",
    color: "#1877F2",
    bgClass: "bg-[#E8F0FE] text-[#0B57D0]",
    maxChars: 2200,
  },
  {
    key: "instagram",
    label: "Instagram",
    shortLabel: "IG",
    color: "#E4405F",
    bgClass: "bg-[#FCE8E6] text-[#B3261E]",
    maxChars: 2200,
  },
  {
    key: "x",
    label: "X (Twitter)",
    shortLabel: "X",
    color: "#1F1F1F",
    bgClass: "bg-[#E9EEF6] text-[#1F1F1F]",
    maxChars: 280,
  },
  {
    key: "linkedin",
    label: "LinkedIn",
    shortLabel: "IN",
    color: "#0A66C2",
    bgClass: "bg-[#D3E3FD] text-[#041E49]",
    maxChars: 3000,
  },
];

export const STATUS_META: Record<
  PostStatus,
  { label: string; bgClass: string; dotColor: string }
> = {
  idea: {
    label: "Idea",
    bgClass: "bg-[#E9EEF6] text-[#444746]",
    dotColor: "#747775",
  },
  draft: {
    label: "Draft",
    bgClass: "bg-[#FEF7E0] text-[#8A5A00]",
    dotColor: "#F9AB00",
  },
  ready: {
    label: "Ready",
    bgClass: "bg-[#E6F4EA] text-[#137333]",
    dotColor: "#1E8E3E",
  },
  published: {
    label: "Published",
    bgClass: "bg-[#E8F0FE] text-[#0B57D0]",
    dotColor: "#0B57D0",
  },
};
