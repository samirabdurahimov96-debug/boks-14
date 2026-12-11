import type { Metadata } from "next";
import { Golos_Text, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const golosText = Golos_Text({
  subsets: ["cyrillic", "latin"],
  weight: ["400", "500", "600"],
  variable: "--font-golos",
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["cyrillic", "latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Бокс 14 — Автосервис и диагностика в Ташкенте",
  description:
    "Техническое обслуживание, компьютерная диагностика OBD-II, ходовая часть и сервис электромобилей в Ташкенте. Фиксированная смета в сумах до начала работ.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={`${golosText.variable} ${jetBrainsMono.variable}`}>
      <body className="min-h-screen bg-[#EFEFED] text-[#16181A] font-sans antialiased selection:bg-[#1B4DFF]/15 selection:text-[#16181A]">
        {children}
      </body>
    </html>
  );
}
