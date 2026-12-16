import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Noto_Sans_Thai } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const notoSansThai = Noto_Sans_Thai({
  variable: "--font-noto-thai",
  subsets: ["thai", "latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "BrandPulse Studio — AI Content & Brand Studio",
  description:
    "จัดการหลายแบรนด์ด้วย Brand DNA วางแผนคอนเทนต์รายสัปดาห์ และสร้างแคปชันหลายแพลตฟอร์มด้วย Google Gemini",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="th"
      className={`${plusJakarta.variable} ${notoSansThai.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[var(--md-sys-color-surface-container)] text-[var(--md-sys-color-on-surface)] font-sans selection:bg-[#D3E3FD] selection:text-[#041E49]">
        {children}
      </body>
    </html>
  );
}
