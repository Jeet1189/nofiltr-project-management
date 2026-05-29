import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { GameProvider } from "@/lib/gameState";
import { NavBar } from "@/components/NavBar";
import { LevelUpOverlay } from "@/components/LevelUpOverlay";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CoinDCX — Post Offer Engagement",
  description: "Your gamified onboarding journey at CoinDCX",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#0a0a0f] text-white">
        <GameProvider>
          <NavBar />
          <main className="flex-1">{children}</main>
          <LevelUpOverlay />
        </GameProvider>
      </body>
    </html>
  );
}
