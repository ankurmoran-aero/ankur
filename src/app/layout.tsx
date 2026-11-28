import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { FloatingChatbot } from "@/components/FloatingChatbot";

export const metadata: Metadata = {
  title: "Ankur Moran — Developer & Founder of Aerocity AI",
  description:
    "Ankur Moran — developer from Assam, India. Backend infrastructure, autonomous coding agents, and Telegram automation systems.",
  keywords: [
    "Ankur Moran",
    "Aerocity AI",
    "developer",
    "backend",
    "AI agents",
    "Telegram bots",
    "India",
  ],
  authors: [{ name: "Ankur Moran" }],
  openGraph: {
    title: "Ankur Moran — Developer & Founder of Aerocity AI",
    description:
      "Backend infrastructure, autonomous coding agents, and Telegram automation systems.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&family=Stylish&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-black text-[#f5f5f5] antialiased">
        <div className="pitch-grid" aria-hidden="true" />
        <Navigation />
        <main id="main-content" className="relative z-10">
          {children}
        </main>
        <Footer />
        <FloatingChatbot />
      </body>
    </html>
  );
}
