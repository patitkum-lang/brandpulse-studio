import { NextResponse } from "next/server";
import { GEMINI_MODEL, generateStructuredJson } from "@/lib/geminiServer";
import { checkRateLimit, getClientKey } from "@/lib/rateLimit";
import { Brand, PlatformKey } from "@/lib/types";

interface PlanRequestBody {
  brand?: Brand;
  campaignName?: string;
  goal?: string;
  count?: number;
}

interface RawPlanResponse {
  items: {
    title: string;
    angle: string;
    primaryPlatform: PlatformKey;
    scheduledDate: string;
    imagePrompt: string;
  }[];
}

const VALID_PLATFORMS: PlatformKey[] = ["facebook", "instagram", "x", "linkedin"];

export async function POST(request: Request) {
  const limit = checkRateLimit(getClientKey(request));
  if (!limit.allowed) {
    return NextResponse.json(
      { error: `เรียก AI ถี่เกินไป กรุณารอ ${limit.retryAfterSec} วินาที` },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSec) } }
    );
  }

  let body: PlanRequestBody;
  try {
    body = (await request.json()) as PlanRequestBody;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const { brand, campaignName, goal = "", count = 4 } = body;
  if (!brand?.name || !campaignName?.trim()) {
    return NextResponse.json(
      { error: "กรุณาระบุข้อมูล Brand และชื่อแคมเปญ" },
      { status: 400 }
    );
  }

  const safeCount = Math.min(Math.max(Number(count) || 4, 3), 7);
  const startDate = new Date().toISOString().slice(0, 10);

  const systemInstruction =
    "You are a Senior Social Media Strategist. Always respond with valid JSON matching the requested schema. Write titles and angles in natural Thai matching the Brand DNA, and write imagePrompt in crisp English.";

  const prompt = `Create a ${safeCount}-post weekly social media content plan starting after ${startDate}.
Brand DNA:
- Name: ${brand.name}
- Industry: ${brand.industry}
- Target Audience: ${brand.targetAudience}
- Tone of Voice: ${brand.toneOfVoice}
- Key Messages: ${(brand.keyMessages || []).join(" | ")}
- Avoid Words: ${(brand.avoidWords || []).join(" | ")}

Campaign: ${campaignName.trim()}
Goal: ${goal.trim() || "Brand awareness and engagement"}

Return JSON with this exact shape:
{
  "items": [
    {
      "title": "หัวข้อโพสต์ภาษาไทยที่น่าสนใจ",
      "angle": "มุมมองการเล่าเรื่องสั้นๆ 1-2 ประโยค",
      "primaryPlatform": "facebook" | "instagram" | "x" | "linkedin",
      "scheduledDate": "YYYY-MM-DD",
      "imagePrompt": "Clean English photography/visual prompt for image generation"
    }
  ]
}`;

  try {
    const data = await generateStructuredJson<RawPlanResponse>(
      systemInstruction,
      prompt
    );
    const items = (data.items || []).slice(0, safeCount).map((item, idx) => ({
      title: String(item.title || `${campaignName} #${idx + 1}`),
      angle: String(item.angle || ""),
      primaryPlatform: VALID_PLATFORMS.includes(item.primaryPlatform)
        ? item.primaryPlatform
        : VALID_PLATFORMS[idx % VALID_PLATFORMS.length],
      scheduledDate: /^\d{4}-\d{2}-\d{2}$/.test(item.scheduledDate || "")
        ? item.scheduledDate
        : startDate,
      imagePrompt: String(item.imagePrompt || ""),
    }));

    return NextResponse.json({ items, model: GEMINI_MODEL });
  } catch (err) {
    const code = err instanceof Error ? err.message : "AI_ERROR";
    if (code === "MISSING_GEMINI_API_KEY") {
      return NextResponse.json(
        { error: "ยังไม่ได้ตั้งค่า GEMINI_API_KEY บนเซิร์ฟเวอร์" },
        { status: 503 }
      );
    }
    return NextResponse.json(
      { error: "ไม่สามารถสร้างแผนคอนเทนต์ได้ในขณะนี้ กรุณาลองใหม่" },
      { status: 500 }
    );
  }
}
