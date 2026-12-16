import { GeneratedPlanItem } from "./mockAi";
import { Brand, PlatformCopy, PlatformKey, Post, RewriteMode } from "./types";

async function postJson<T>(url: string, payload: unknown): Promise<T> {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = (await res.json()) as T & { error?: string };
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data;
}

export async function generateCampaignPlan(
  brand: Brand,
  campaignName: string,
  goal: string,
  count: number
): Promise<{ items: GeneratedPlanItem[]; model: string }> {
  return postJson("/api/ai/plan", { brand, campaignName, goal, count });
}

export async function generatePlatformCopies(
  brand: Brand,
  post: Post
): Promise<{ copies: Record<PlatformKey, PlatformCopy>; model: string }> {
  return postJson("/api/ai/copies", { brand, post });
}

export async function rewriteCaption(
  brand: Brand,
  platform: PlatformKey,
  currentCaption: string,
  mode: RewriteMode
): Promise<{ caption: string; note: string; model: string }> {
  return postJson("/api/ai/rewrite", {
    brand,
    platform,
    currentCaption,
    mode,
  });
}
