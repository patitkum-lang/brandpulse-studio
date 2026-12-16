import { Brand, Post } from "./types";

const NOW = new Date().toISOString();

export const SEED_BRANDS: Brand[] = [
  {
    id: "brand-kopi-craft",
    userId: "demo-user",
    name: "Kopi Craft Roasters",
    emoji: "☕",
    color: "#0B57D0",
    industry: "Specialty Coffee & Cold Brew Roastery",
    targetAudience: "คนทำงานสายครีเอทีฟ อายุ 24–38 ปี ที่ชอบกาแฟคั่วพิเศษและคาเฟ่สไตล์มินิมอล",
    toneOfVoice: "อบอุ่น เป็นกันเอง แต่มีความเชี่ยวชาญเรื่องเมล็ดกาแฟ (Craft, Warm, Authentic)",
    keyMessages: [
      "สกัดเย็น 18 ชั่วโมง นุ่มละมุนไม่เปรี้ยวโดด",
      "เมล็ด Single-Origin คั่วสดใหม่ทุกสัปดาห์",
      "พร้อมดื่มทั้งหน้าร้านและแบบขวดส่งตรงถึงบ้าน",
    ],
    avoidWords: ["ราคาถูกสุดๆ", "ห้ามพลาดเด็ดขาด", "ลดกระหน่ำ"],
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    id: "brand-lumina-skin",
    userId: "demo-user",
    name: "Lumina Skin Lab",
    emoji: "✨",
    color: "#006A6A",
    industry: "Clean Botanical Skincare",
    targetAudience: "ผู้หญิงและผู้ชายผิวแพ้ง่าย อายุ 22–35 ปี ที่ใส่ใจส่วนผสมที่พิสูจน์ได้",
    toneOfVoice: "โปร่งใส มีหลักการวิทยาศาสตร์ แต่อ่านง่ายและให้กำลังใจ (Clean, Science-backed, Gentle)",
    keyMessages: [
      "สูตรอ่อนโยนปราศจากน้ำหอมและแอลกอฮอล์",
      "ฟื้นบำรุงเกราะป้องกันผิวด้วย Ceramide + Niacinamide",
      "ผ่านการทดสอบโดยแพทย์ผิวหนัง",
    ],
    avoidWords: ["ขาวไวใน 3 วัน", "มหัศจรรย์", "การันตีหายขาด"],
    createdAt: NOW,
    updatedAt: NOW,
  },
];

export const SEED_POSTS: Post[] = [
  {
    id: "post-1",
    userId: "demo-user",
    brandId: "brand-kopi-craft",
    campaignName: "Summer Cold Brew Launch",
    title: "เบื้องหลังการสกัดเย็น 18 ชั่วโมง",
    angle: "เล่าเรื่องความพิถีพิถันของเวลาและอุณหภูมิที่ทำให้ได้รสหวานธรรมชาติ",
    scheduledDate: "2026-12-17",
    status: "published",
    primaryPlatform: "instagram",
    imagePrompt:
      "Minimalist sunlit specialty coffee bar, crystal glass of slow-steeped cold brew coffee with clear ice cubes, warm morning shadows, editorial food photography, soft neutral background",
    copies: {
      instagram: {
        caption:
          "เติมความสดชื่นให้เช้าวันหยุดด้วย Cold Brew ที่เราสกัดเย็นนาน 18 ชั่วโมง ☕✨\n\nคัดสรรเมล็ด Ethiopia Single-Origin คั่วอ่อน ให้ความหวานธรรมชาติและกลิ่นฟลอรัลบางๆ ดื่มง่ายโดยไม่ต้องเติมน้ำตาล พร้อมเสิร์ฟทั้งหน้าร้านและแบบขวดแช่เย็นแล้ววันนี้",
        hashtags: ["#KopiCraft", "#ColdBrew", "#SpecialtyCoffee", "#CraftRoasting"],
        cta: "แวะมาลองแก้วแรกของสัปดาห์ หรือสั่งแบบขวดผ่านลิงก์หน้าโปรไฟล์ได้เลย",
        updatedAt: NOW,
      },
      facebook: {
        caption:
          "ทำไม Cold Brew ของ Kopi Craft ถึงต้องใช้เวลาสกัดนานถึง 18 ชั่วโมง?\n\nเพราะการสกัดด้วยน้ำเย็นอย่างช้าๆ ช่วยดึงความหวานละมุนและกลิ่นดอกไม้จากเมล็ด Ethiopia ออกมาได้ครบถ้วน โดยลดความขมและกรดที่บาดคอลงไปกว่าครึ่ง ทำให้ได้กาแฟที่ดื่มง่าย สดชื่น และคงรสชาติเดิมได้นานหลายวันในตู้เย็นครับ",
        hashtags: ["#KopiCraftRoasters", "#ColdBrewThailand", "#กาแฟคั่วพิเศษ"],
        cta: "คอมเมนต์บอกหน่อยครับว่าชอบดื่มแบบ Black เย็นๆ หรือใส่นมโอ๊ตมากกว่ากัน?",
        updatedAt: NOW,
      },
      x: {
        caption:
          "18 ชั่วโมงในน้ำเย็น = ความหวานธรรมชาติแบบไม่ต้องพึ่งไซรัป ☕ Ethiopia Single-Origin Cold Brew ล็อตใหม่พร้อมเสิร์ฟแล้ววันนี้ที่ Kopi Craft",
        hashtags: ["#ColdBrew", "#SpecialtyCoffee"],
        cta: "สั่งล่วงหน้าได้เลยที่หน้าร้าน",
        updatedAt: NOW,
      },
      linkedin: {
        caption:
          "Consistency is the hardest part of specialty coffee. For our Summer Cold Brew Launch, our roasting team ran 14 extraction trials before locking in an 18-hour cold steep profile for our washed Ethiopian lot — balancing clarity, natural sweetness, and shelf stability for bottled delivery.",
        hashtags: ["#SpecialtyCoffee", "#CraftBeverage", "#ProductCraft"],
        cta: "Interested in office cold brew subscriptions? Send us a message.",
        updatedAt: NOW,
      },
    },
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    id: "post-2",
    userId: "demo-user",
    brandId: "brand-kopi-craft",
    campaignName: "Summer Cold Brew Launch",
    title: "Summer Roastery Open House",
    angle: "ชวนลูกค้ามาเปิดประสบการณ์ชิมกาแฟ (Cupping Session) กับโรสเตอร์ตัวจริง",
    scheduledDate: "2026-12-19",
    status: "ready",
    primaryPlatform: "facebook",
    imagePrompt:
      "Warm modern coffee roastery interior, barista pouring filter coffee during a small tasting workshop, natural light, clean Material aesthetic",
    copies: {
      facebook: {
        caption:
          "วันเสาร์นี้เปิดโรงคั่วต้อนรับคอกาแฟทุกคนครับ! ☕\n\nชวนมาร่วม Cupping Session ชิมเมล็ดล็อตพิเศษ 4 แหล่งปลูก พร้อมพูดคุยกับทีมคั่วแบบใกล้ชิด ไม่จำเป็นต้องมีพื้นฐานก็มาร่วมสนุกได้ครับ รับจำกัดรอบละ 12 ท่านเท่านั้น",
        hashtags: ["#KopiCraft", "#CoffeeCupping", "#RoasteryTour"],
        cta: "ลงทะเบียนจองที่นั่งฟรีผ่านแชทเพจได้เลยครับ",
        updatedAt: NOW,
      },
      instagram: {
        caption:
          "Saturday plans: ชวนมาดมกลิ่นกาแฟคั่วสดและชิม 4 Single-Origin ล็อตใหม่ที่โรงคั่วกัน ✨ รอบละ 12 ที่นั่งเท่านั้น!",
        hashtags: ["#KopiCraft", "#RoasteryOpenHouse", "#BKKCafe"],
        cta: "ทัก DM เพื่อจองที่นั่งได้เลย",
        updatedAt: NOW,
      },
    },
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    id: "post-3",
    userId: "demo-user",
    brandId: "brand-kopi-craft",
    campaignName: "Summer Cold Brew Launch",
    title: "ทำความรู้จักเมล็ด Ethiopia Yirgacheffe",
    angle: "ให้ความรู้เรื่อง Tasting Notes แบบเข้าใจง่ายสำหรับมือใหม่",
    scheduledDate: "2026-12-21",
    status: "draft",
    primaryPlatform: "x",
    imagePrompt:
      "Macro flatlay of freshly roasted coffee beans with jasmine flowers and citrus peel on off-white stone surface, crisp soft daylight",
    copies: {},
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    id: "post-4",
    userId: "demo-user",
    brandId: "brand-lumina-skin",
    campaignName: "Barrier Repair Essentials",
    title: "3 สัญญาณที่บอกว่าเกราะป้องกันผิวกำลังอ่อนแอ",
    angle: "คอนเทนต์ให้ความรู้ (Educational) ชวนเช็กสภาพผิวตัวเองก่อนเลือกสกินแคร์",
    scheduledDate: "2026-12-18",
    status: "ready",
    primaryPlatform: "instagram",
    imagePrompt:
      "Clean minimalist frosted glass serum bottle on pale blue water ripple surface, soft diffused clinical daylight, serene skincare photography",
    copies: {
      instagram: {
        caption:
          "ผิวแห้งตึง แดงง่าย หรือทาสกินแคร์เดิมแล้วเริ่มแสบ? 💧\n\nนี่อาจเป็น 3 สัญญาณว่า Skin Barrier ของคุณกำลังขอพักผ่อน ลองลดขั้นตอนที่รุนแรงแล้วกลับมาเติม Ceramide + Niacinamide สูตรอ่อนโยนที่ปราศจากน้ำหอมดูนะครับ",
        hashtags: ["#LuminaSkinLab", "#SkinBarrier", "#SensitiveSkin"],
        cta: "เซฟโพสต์นี้ไว้เช็กผิวตัวเองคืนนี้ได้เลย",
        updatedAt: NOW,
      },
    },
    createdAt: NOW,
    updatedAt: NOW,
  },
];
