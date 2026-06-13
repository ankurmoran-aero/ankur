import type { Metadata } from 'next';
import './globals.css';
import { GeometricBackground } from '@/components/GeometricBackground';
import { StarBackground } from '@/components/StarBackground';
import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';
import { FloatingChatbot } from '@/components/FloatingChatbot';

export const metadata: Metadata = {
  title: "Ankur Moran | AI Architect & Builder",
  description: "Portfolio of Ankur Moran — AI Infrastructure Architect, founder of Aerocity AI. Building autonomous intelligence systems from Assam, India.",
  keywords: ["Ankur Moran", "AI Architect", "Aerocity AI", "AI Engineering", "Portfolio", "India"],
  authors: [{ name: "Ankur Moran" }],
  openGraph: {
    title: "Ankur Moran | AI Architect",
    description: "Building the future of AI orchestration.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* Non-render-blocking font load: preload key weights, swap on the rest */}
        <link
          rel="preload"
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@600;700&family=JetBrains+Mono:wght@400&display=swap"
          as="style"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Space+Grotesk:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;700&display=swap"
          rel="stylesheet"
          // @ts-ignore
          fetchpriority="low"
        />
      </head>
      <body className="font-body antialiased min-h-screen">
        {/* Skip to content */}
        <a href="#main-content" className="skip-link">Skip to content</a>

        <GeometricBackground />
        <StarBackground />
        <Navigation />
        <FloatingChatbot />

        {/* Extra top padding on mobile for bottom nav */}
        <main
          id="main-content"
          className="relative z-10 min-h-screen pt-16 sm:pt-20 pb-20 md:pb-0"
        >
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}
