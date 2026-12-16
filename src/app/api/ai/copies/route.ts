import { NextResponse } from "next/server";
import { GEMINI_MODEL, generateStructuredJson } from "@/lib/geminiServer";
import { checkRateLimit, getClientKey } from "@/lib/rateLimit";
import { Brand, PlatformCopy, PlatformKey, Post } from "@/lib/types";

interface CopiesRequestBody {
  brand?: Brand;
  post?: Post;
}

type RawCopiesResponse = Record<
  PlatformKey,
  { caption: string; hashtags: string[]; cta: string }
>;

export async function POST(request: Request) {
  const limit = checkRateLimit(getClientKey(request));
  if (!limit.allowed) {
    return NextResponse.json(
      { error: `เรียก AI ถี่เกินไป กรุณารอ ${limit.retryAfterSec} วินาที` },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSec) } }
    );
  }

  let body: CopiesRequestBody;
  try {
    body = (await request.json()) as CopiesRequestBody;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const { brand, post } = body;
  if (!brand?.name || !post?.title) {
    return NextResponse.json(
      { error: "กรุณาระบุข้อมูล Brand และ Post" },
      { status: 400 }
    );
  }

  const systemInstruction =
    "You are an expert multi-platform social media copywriter. Strictly follow the Brand DNA and never use any Avoid Words. Write Facebook, Instagram, and X in natural Thai, and LinkedIn in polished Thai or English suitable for professionals. Return valid JSON only.";

  const prompt = `Generate platform-tailored social copies for 4 platforms (facebook, instagram, x, linkedin).
Brand DNA:
- Name: ${brand.name} (${brand.emoji || ""})
- Industry: ${brand.industry}
- Target Audience: ${brand.targetAudience}
- Tone of Voice: ${brand.toneOfVoice}
- Key Messages: ${(brand.keyMessages || []).join(" | ")}
- Avoid Words (NEVER USE): ${(brand.avoidWords || []).join(" | ")}

Post Context:
- Campaign: ${post.campaignName}
- Title: ${post.title}
- Angle: ${post.angle}

Constraints:
- x caption MUST be <= 220 characters.
- Include 2-4 relevant hashtags starting with #.
- Include a clear cta per platform.

Return JSON with exact keys: "facebook", "instagram", "x", "linkedin". Each key maps to:
{ "caption": "...", "hashtags": ["#tag1", "#tag2"], "cta": "..." }`;

  try {
    const raw = await generateStructuredJson<RawCopiesResponse>(
      systemInstruction,
      prompt
    );
    const now = new Date().toISOString();
    const platforms: PlatformKey[] = ["facebook", "instagram", "x", "linkedin"];
    const copies = {} as Record<PlatformKey, PlatformCopy>;

    for (const key of platforms) {
      const item = raw[key];
      copies[key] = {
        caption: String(item?.caption || ""),
        hashtags: Array.isArray(item?.hashtags)
          ? item.hashtags.map(String).slice(0, 6)
          : [],
        cta: String(item?.cta || ""),
        updatedAt: now,
      };
    }

    return NextResponse.json({ copies, model: GEMINI_MODEL });
  } catch (err) {
    const code = err instanceof Error ? err.message : "AI_ERROR";
    if (code === "MISSING_GEMINI_API_KEY") {
      return NextResponse.json(
        { error: "ยังไม่ได้ตั้งค่า GEMINI_API_KEY บนเซิร์ฟเวอร์" },
        { status: 503 }
      );
    }
    return NextResponse.json(
      { error: "ไม่สามารถสร้างแคปชันได้ในขณะนี้ กรุณาลองใหม่" },
      { status: 500 }
    );
  }
}
