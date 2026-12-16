import { Brand, PlatformCopy, PlatformKey, Post, RewriteMode } from "./types";

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export interface GeneratedPlanItem {
  title: string;
  angle: string;
  primaryPlatform: PlatformKey;
  scheduledDate: string;
  imagePrompt: string;
}

/**
 * Step 3 Local Mock AI — designed with the exact contract used by Step 5 (/api/ai/*).
 * When GEMINI_API_KEY is connected in Step 5, the UI switches to real Gemini 2.5 Flash routes.
 */
export async function generateCampaignPlanMock(
  brand: Brand,
  campaignName: string,
  goal: string,
  count: number
): Promise<GeneratedPlanItem[]> {
  await delay(850);

  const platforms: PlatformKey[] = ["instagram", "facebook", "x", "linkedin"];
  const keyMsg = brand.keyMessages[0] || brand.industry;
  const templates = [
    {
      title: `เปิดตัวแคมเปญ ${campaignName}: เบื้องหลังแนวคิด`,
      angle: `เล่าแรงบันดาลใจของแคมเปญให้ตรงกับกลุ่ม ${brand.targetAudience}`,
      imagePrompt: `Clean Material editorial photography for ${brand.name}, hero visual representing ${campaignName}, bright natural light, minimalist composition`,
    },
    {
      title: `เจาะลึกจุดเด่น: ${keyMsg}`,
      angle: `เปรียบเทียบให้เห็นคุณค่าจริงโดยคงโทนเสียง "${brand.toneOfVoice}"`,
      imagePrompt: `Close-up lifestyle product shot for ${brand.name} (${brand.industry}), crisp textures, warm daylight, studio quality`,
    },
    {
      title: `3 คำถามยอดฮิตเกี่ยวกับ ${campaignName}`,
      angle: `ตอบข้อสงสัยแบบเข้าใจง่าย ลดความลังเลก่อนตัดสินใจ (${goal})`,
      imagePrompt: `Minimalist carousel cover graphic layout for ${brand.name}, clean typography space, soft tonal surface`,
    },
    {
      title: `รีวิวและประสบการณ์จริงจากลูกค้า`,
      angle: `สร้างความน่าเชื่อถือด้วยเรื่องเล่าจริงและชวนคอมเมนต์แลกเปลี่ยน`,
      imagePrompt: `Authentic candid lifestyle photo of target customer enjoying ${brand.name} product, soft airy tones`,
    },
    {
      title: `สรุปไฮไลต์ & ชวนร่วมกิจกรรมช่วงโค้งสุดท้าย`,
      angle: `กระตุ้น Action ปิดท้ายสัปดาห์ให้สอดคล้องกับเป้าหมาย: ${goal}`,
      imagePrompt: `Vibrant yet clean promotional flatlay for ${brand.name}, balanced whitespace, modern studio lighting`,
    },
  ];

  const today = new Date();
  return Array.from({ length: Math.min(Math.max(count, 3), 7) }).map((_, i) => {
    const t = templates[i % templates.length];
    const d = new Date(today);
    d.setDate(today.getDate() + i + 1);
    return {
      title: t.title,
      angle: t.angle,
      primaryPlatform: platforms[i % platforms.length],
      scheduledDate: d.toISOString().slice(0, 10),
      imagePrompt: t.imagePrompt,
    };
  });
}

export async function generatePlatformCopiesMock(
  brand: Brand,
  post: Post
): Promise<Record<PlatformKey, PlatformCopy>> {
  await delay(900);
  const now = new Date().toISOString();
  const tagBase = brand.name.replace(/\s+/g, "");
  const highlight = brand.keyMessages[0] || brand.industry;

  return {
    facebook: {
      caption: `${post.title} — จาก ${brand.name} ${brand.emoji}\n\n${post.angle}\n\nเพราะเราเชื่อใน "${highlight}" ทุกขั้นตอนจึงออกแบบมาเพื่อ ${brand.targetAudience} โดยเฉพาะครับ`,
      hashtags: [`#${tagBase}`, "#BrandStory", "#ContentStudio"],
      cta: "ใครเคยลองแล้วหรือมีคำถามเพิ่มเติม คอมเมนต์คุยกันใต้โพสต์นี้ได้เลยครับ",
      updatedAt: now,
    },
    instagram: {
      caption: `${brand.emoji} ${post.title}\n\n${post.angle} ✨\n${highlight} — ออกแบบมาในสไตล์ ${brand.toneOfVoice}`,
      hashtags: [`#${tagBase}`, "#DailyHighlight", "#CraftedForYou", "#NewDrop"],
      cta: "เซฟเก็บไว้ดู หรือกดลิงก์หน้าโปรไฟล์เพื่อดูรายละเอียดเพิ่มเติม",
      updatedAt: now,
    },
    x: {
      caption: `${brand.emoji} ${post.title} — ${highlight} (${post.campaignName})`,
      hashtags: [`#${tagBase}`, "#Update"],
      cta: "ดูรายละเอียดเพิ่มเติมในเธรดนี้เลย 👇",
      updatedAt: now,
    },
    linkedin: {
      caption: `Behind "${post.campaignName}" at ${brand.name}:\n\n${post.title}. ${post.angle}\n\nOur focus remains clear: ${highlight} — tailored specifically for ${brand.targetAudience}.`,
      hashtags: [`#${tagBase}`, "#BrandStrategy", "#MarketingInsights"],
      cta: "How is your team approaching content consistency this quarter? Share in the comments.",
      updatedAt: now,
    },
  };
}

export async function rewriteCaptionMock(
  brand: Brand,
  platform: PlatformKey,
  currentCaption: string,
  mode: RewriteMode
): Promise<{ caption: string; note: string }> {
  await delay(550);
  if (mode === "punchier") {
    return {
      caption: `⚡ ${currentCaption.trim()}\n\nสั้น กระชับ และชัดเจนในแบบฉบับ ${brand.name} ${brand.emoji}`,
      note: `ปรับจังหวะเปิดประโยคให้ดึงดูดสายตาขึ้นสำหรับ ${platform.toUpperCase()}`,
    };
  }
  if (mode === "cta") {
    return {
      caption: `${currentCaption.trim()}\n\n👉 ลองสัมผัสประสบการณ์จาก ${brand.name} วันนี้ ทักแชทหรือคลิกลิงก์หน้าโปรไฟล์ได้เลย!`,
      note: "เพิ่ม Call-to-Action ที่ชัดเจนและชวนลงมือทำทันที",
    };
  }
  if (mode === "shorten") {
    const shortText = currentCaption.split("\n")[0].slice(0, 140);
    return {
      caption: `${shortText}${shortText.length >= 140 ? "..." : ""} ${brand.emoji}`,
      note: "ย่อให้กระชับ อ่านจบภายใน 3 วินาที",
    };
  }
  const hasAvoided = brand.avoidWords.some((w) =>
    w.trim() ? currentCaption.includes(w.trim()) : false
  );
  return {
    caption: currentCaption,
    note: hasAvoided
      ? "⚠️ Brand Voice Score: 72/100 — พบคำที่อยู่ในรายการห้ามใช้ของแบรนด์ แนะนำให้ปรับออก"
      : `✅ Brand Voice Score: 94/100 — น้ำเสียงตรงกับ "${brand.toneOfVoice}" และไม่มีคำต้องห้าม`,
  };
}
