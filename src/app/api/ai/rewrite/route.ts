import { NextResponse } from "next/server";
import { GEMINI_MODEL, generateStructuredJson } from "@/lib/geminiServer";
import { checkRateLimit, getClientKey } from "@/lib/rateLimit";
import { Brand, PlatformKey, RewriteMode } from "@/lib/types";

interface RewriteRequestBody {
  brand?: Brand;
  platform?: PlatformKey;
  currentCaption?: string;
  mode?: RewriteMode;
}

interface RewriteResponse {
  caption: string;
  note: string;
}

const MODE_INSTRUCTIONS: Record<RewriteMode, string> = {
  punchier: "Make the opening hook stronger and punchier while keeping the exact Brand DNA.",
  cta: "Enhance the ending with a compelling, natural Call-to-Action tailored to the platform.",
  shorten: "Shorten the caption by ~40% so it can be read in 3 seconds while preserving the key message.",
  brand_audit:
    "Do NOT change the caption (return the original caption verbatim in 'caption'). In 'note', give a Brand Voice Score out of 100 and 1-2 concise Thai sentences of feedback checking tone alignment and avoid words.",
};

export async function POST(request: Request) {
  const limit = checkRateLimit(getClientKey(request));
  if (!limit.allowed) {
    return NextResponse.json(
      { error: `เรียก AI ถี่เกินไป กรุณารอ ${limit.retryAfterSec} วินาที` },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSec) } }
    );
  }

  let body: RewriteRequestBody;
  try {
    body = (await request.json()) as RewriteRequestBody;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const { brand, platform = "instagram", currentCaption = "", mode } = body;
  if (!brand?.name || !currentCaption.trim() || !mode || !(mode in MODE_INSTRUCTIONS)) {
    return NextResponse.json(
      { error: "ข้อมูลสำหรับปรับแก้แคปชันไม่ครบถ้วน" },
      { status: 400 }
    );
  }

  const systemInstruction =
    "You are an expert Brand Voice Editor. Respond ONLY with valid JSON: { \"caption\": string, \"note\": string }. Write 'note' in concise Thai.";

  const prompt = `Task: ${MODE_INSTRUCTIONS[mode]}
Platform: ${platform}
Brand DNA:
- Name: ${brand.name}
- Tone of Voice: ${brand.toneOfVoice}
- Key Messages: ${(brand.keyMessages || []).join(" | ")}
- Avoid Words: ${(brand.avoidWords || []).join(" | ")}

Current Caption:
"""
${currentCaption.slice(0, 3000)}
"""`;

  try {
    const data = await generateStructuredJson<RewriteResponse>(
      systemInstruction,
      prompt
    );
    return NextResponse.json({
      caption: String(data.caption || currentCaption),
      note: String(data.note || "ปรับแก้แคปชันด้วย Gemini 2.5 Flash เรียบร้อยแล้ว"),
      model: GEMINI_MODEL,
    });
  } catch (err) {
    const code = err instanceof Error ? err.message : "AI_ERROR";
    if (code === "MISSING_GEMINI_API_KEY") {
      return NextResponse.json(
        { error: "ยังไม่ได้ตั้งค่า GEMINI_API_KEY บนเซิร์ฟเวอร์" },
        { status: 503 }
      );
    }
    return NextResponse.json(
      { error: "ไม่สามารถปรับแก้แคปชันได้ในขณะนี้ กรุณาลองใหม่" },
      { status: 500 }
    );
  }
}
