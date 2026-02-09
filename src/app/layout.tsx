import type { Metadata } from "next";
import "./globals.css";
import { Inter, Prata } from "next/font/google";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-sans",
  display: "swap",
});

const prata = Prata({
  subsets: ["latin", "cyrillic"],
  weight: "400",
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "CherryBody — Грудь без пластики",
  description:
    "Естественная работа с формой и состоянием груди — без операций. Онлайн-курс 8 недель.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru" className={`${inter.variable} ${prata.variable}`}>
      <body>{children}</body>
    </html>
  );
}
