import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { BackgroundEffects } from "@/components/layout/background-effects";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { ScrollProgress } from "@/components/layout/scroll-progress";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sai Kumar | Software Engineer Portfolio",
  description:
    "Modern developer portfolio featuring projects, skills, and experience for software engineering opportunities.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} bg-[#05070f] text-zinc-100 antialiased`}
      >
        <ScrollProgress />
        <BackgroundEffects />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
