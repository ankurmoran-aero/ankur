import type { Metadata } from 'next';
import './globals.css';
import { GeometricBackground } from '@/components/GeometricBackground';
import { StarBackground } from '@/components/StarBackground';
import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';
import { FloatingChatbot } from '@/components/FloatingChatbot';

export const metadata: Metadata = {
  title: "Ankur Moran | Developer",
  description: "Ankur Moran — developer from Assam, India. Building backend tools, bots, and AI infrastructure.",
  keywords: ["Ankur Moran", "Aerocity AI", "developer", "backend", "bots", "Python", "Docker", "India"],
  authors: [{ name: "Ankur Moran" }],
  openGraph: {
    title: "Ankur Moran | Developer",
    description: "Developer from Assam, India. Backend tools, bots, AI projects.",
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
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;0,800;1,400;1,600&family=IBM+Plex+Mono:wght@400;700&display=swap"
          as="style"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;0,800;0,900;1,400;1,600&family=Lora:ital,wght@0,400;0,500;0,600;1,400&family=IBM+Plex+Mono:wght@400;500;700&display=swap"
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
