# BrandPulse Studio — System Architecture (`ARCHITECTURE.md`)

> เอกสารพิมพ์เขียวระบบ (Step 2) สำหรับ **BrandPulse Studio** — AI Content & Brand Studio บน **Google Material Design 3 (M3)**

---

## 1. Tech Stack

- **Framework:** Next.js (App Router) + TypeScript
- **Styling & Design System:** Tailwind CSS + Google Material Design 3 (M3) CSS Tokens (`#F0F4F9` surface container, `#0B57D0` primary, `#D3E3FD` primary container, pill shapes, `Plus Jakarta Sans` + `Noto Sans Thai`)
- **Icons:** `lucide-react`
- **Auth & Database (Step 4):** Firebase Authentication (Google Sign-In) + Cloud Firestore
- **AI Engine (Step 5):** Google Gemini API (`@google/genai`, model `gemini-2.5-flash`) ผ่าน Server-side Route Handlers เท่านั้น

---

## 2. Firestore Database Schema (Nested Multi-Workspace)

ทุก Document ต้องเก็บ `userId` เพื่อใช้บังคับสิทธิ์แบบ Row-Level Security ใน `firestore.rules`

```
users/{userId}
  - uid: string
  - email: string
  - displayName: string
  - photoURL: string | null
  - createdAt: Timestamp

brands/{brandId}
  - id: string
  - userId: string                    // เจ้าของแบรนด์ (Required for security rules)
  - name: string                      // ชื่อแบรนด์ เช่น "Kopi Craft Roasters"
  - color: string                     // สี Badge ประจำแบรนด์ (hex)
  - industry: string                  // ธุรกิจ/สินค้า
  - targetAudience: string            // กลุ่มเป้าหมาย
  - toneOfVoice: string               // โทนเสียง เช่น "อบอุ่น เป็นกันเอง แต่เชี่ยวชาญเรื่องกาแฟ"
  - keyMessages: string[]             // คีย์เวิร์ดหลัก / จุดขาย
  - avoidWords: string[]              // คำหรือแนวทางที่ห้ามใช้
  - createdAt: Timestamp
  - updatedAt: Timestamp

posts/{postId}
  - id: string
  - userId: string                    // เจ้าของ (Required for security rules)
  - brandId: string                   // Foreign key -> brands/{brandId}
  - campaignName: string              // ชื่อแคมเปญ เช่น "Summer Cold Brew Launch"
  - title: string                     // หัวข้อโพสต์
  - angle: string                     // มุมมองการเล่าเรื่อง
  - scheduledDate: string             // YYYY-MM-DD
  - status: "idea" | "draft" | "ready" | "published"
  - primaryPlatform: "facebook" | "instagram" | "x" | "linkedin"
  - imagePrompt: string               // Prompt แนะนำสำหรับสร้างภาพประกอบ
  - copies: {
      facebook?: PlatformCopy
      instagram?: PlatformCopy
      x?: PlatformCopy
      linkedin?: PlatformCopy
    }
  - createdAt: Timestamp
  - updatedAt: Timestamp

// Sub-type: PlatformCopy
// {
//   caption: string
//   hashtags: string[]
//   cta: string
//   updatedAt: string
// }
```

---

## 3. API Routes (Server-Side Only)

| Endpoint | Method | หน้าที่ | Security Guardrails |
| :--- | :--- | :--- | :--- |
| `/api/ai/plan` | `POST` | รับ Brand DNA + Campaign Brief → คืนค่าแผนคอนเทนต์ 3–7 โพสต์เป็น Structured JSON | Input validation, Rate limiting, Server-side `GEMINI_API_KEY` |
| `/api/ai/copies` | `POST` | รับ Brand DNA + Post Idea → สร้างแคปชัน 4 แพลตฟอร์ม (`facebook`, `instagram`, `x`, `linkedin`) + `imagePrompt` | Input validation, Rate limiting, Server-side `GEMINI_API_KEY` |
| `/api/ai/rewrite` | `POST` | ปรับแก้แคปชันตามคำสั่งด่วน (`punchier`, `cta`, `shorten`, `brand_audit`) | Input validation, Rate limiting, Server-side `GEMINI_API_KEY` |

---

## 4. Folder Structure (Modular <= 250 lines/file)

```
src/
├── app/
│   ├── layout.tsx               # Fonts (Plus Jakarta Sans + Noto Sans Thai) & Metadata
│   ├── globals.css              # Material Design 3 CSS variables & utility classes
│   ├── page.tsx                 # Main App Shell Entry
│   └── api/
│       └── ai/
│           ├── plan/route.ts    # Step 5: Weekly AI Planner endpoint
│           ├── copies/route.ts  # Step 5: Multi-platform copy endpoint
│           └── rewrite/route.ts # Step 5: Quick AI rewrite endpoint
├── components/
│   ├── layout/
│   │   ├── Sidebar.tsx          # M3 Navigation Drawer + Brand Switcher + FAB
│   │   └── TopBar.tsx           # Breadcrumb, Search, Mode badge (Demo / Live Firebase)
│   ├── overview/
│   │   └── OverviewView.tsx     # Summary KPIs + Quick actions
│   ├── brand/
│   │   ├── BrandDnaView.tsx     # View & Edit active Brand DNA
│   │   └── BrandModal.tsx       # Create new Brand Workspace modal
│   ├── planner/
│   │   └── PlannerView.tsx      # AI Weekly Campaign Planner + Pipeline cards
│   ├── studio/
│   │   ├── ContentStudioView.tsx# Split-pane post list + editor container
│   │   └── CaptionEditor.tsx    # M3 Platform tabs + Caption + Hashtags + Quick AI chips
│   └── calendar/
│       └── CalendarView.tsx     # Weekly/List schedule & status pipeline board
├── lib/
│   ├── types.ts                 # Shared TypeScript interfaces (Brand, Post, PlatformCopy)
│   ├── seedData.ts              # Realistic Thai/English demo workspace data
│   ├── storage.ts               # Local demo persistence (Step 3) -> swapped/synced with Firestore (Step 4)
│   ├── firebase.ts              # Step 4: Firebase client initialization
│   └── rateLimit.ts             # Step 5: In-memory sliding-window rate limiter
└── hooks/
    └── useStudioStore.ts        # Workspace state management (brands, posts, filters, active view)
```

---

## 5. Architecture Transition Plan (Step 3 ➔ Step 4 ➔ Step 5)

1. **Step 3 (Local MVP):** แอปรันได้ 100% บน Local Storage + Smart Mock AI เพื่อให้ทดสอบ UX/UI และทุก Flow ได้ทันทีโดยไม่ต้องมี API Key
2. **Step 4 (Firebase Live):** เมื่อใส่ค่า `NEXT_PUBLIC_FIREBASE_*` ใน `.env.local` ระบบจะเปิดปุ่ม Google Sign-In และซิงก์ข้อมูล `brands` / `posts` ลง Firestore แบบ Real-time พร้อม `firestore.rules`
3. **Step 5 (Gemini Live):** เมื่อใส่ `GEMINI_API_KEY` ใน `.env.local` ทุกปุ่ม AI จะเรียก Gemini 2.5 Flash ผ่าน `/api/ai/*` แบบ Structured JSON จริง
