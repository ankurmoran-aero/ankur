"use client";

import React, { useState, useEffect } from 'react';
import { Menu, Cpu, Music, User, Flame, ChevronRight, MessageSquare, X, Fingerprint } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetClose
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';

const navLinks = [
  { name: 'Profile', href: '/profile', icon: Fingerprint, desc: 'Core Node' },
  { name: 'About', href: '/about', icon: User, desc: 'My Story' },
  { name: 'AI Lab', href: '/ai', icon: Cpu, desc: 'Projects' },
  { name: 'Music', href: '/music', icon: Music, desc: 'Vocals' },
  { name: 'Vision', href: '/manifesto', icon: Flame, desc: 'The Plan' },
  { name: 'Connect', href: '/connect', icon: MessageSquare, desc: 'Contact' },
];

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!mounted) return null;

  return (
    <>
      {/* ── Top Navbar ── */}
      <nav
        className={cn(
          "fixed top-0 left-0 right-0 z-[100] transition-all duration-300 px-4 sm:px-6 py-3",
          scrolled
            ? "bg-[#0E0E12]/92 backdrop-blur-xl border-b border-white/5 shadow-[0_1px_0_rgba(255,59,59,0.06)]"
            : "bg-transparent"
        )}
        aria-label="Primary navigation"
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="group flex items-center gap-2.5 sm:gap-3" aria-label="Ankur Moran — Home">
            <div className="w-9 h-9 sm:w-10 sm:h-10 bg-primary/10 border border-primary/25 rounded-lg flex items-center justify-center transition-all group-hover:border-primary/60 group-hover:bg-primary/20 group-hover:shadow-[0_0_16px_rgba(255,59,59,0.2)]">
              <span className="font-display font-bold text-primary text-xs sm:text-sm tracking-tighter">AM</span>
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-xs sm:text-sm font-display font-bold tracking-tighter uppercase text-foreground/90">Ankur Moran</span>
              <span className="text-[9px] font-code text-primary tracking-[0.25em] uppercase mt-0.5 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse inline-block" />
                Online
              </span>
            </div>
          </Link>

          {/* Desktop nav links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={cn(
                  "relative px-4 py-2 rounded-lg text-xs font-headline font-semibold uppercase tracking-wider transition-all duration-200",
                  pathname === link.href
                    ? "text-primary bg-primary/10 shadow-[inset_0_0_0_1px_hsl(var(--primary)/0.25)]"
                    : "text-muted-foreground hover:text-foreground hover:bg-white/5"
                )}
              >
                {link.name}
                {pathname === link.href && (
                  <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary" />
                )}
              </Link>
            ))}
          </div>

          {/* Mobile hamburger */}
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden w-10 h-10 hover:bg-white/5 border border-white/8 rounded-xl transition-all"
                aria-label="Open menu"
              >
                <Menu className="w-4 h-4 text-foreground/70" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-full max-w-xs sm:max-w-sm bg-[#0E0E12]/98 backdrop-blur-3xl border-l border-white/6 p-0 flex flex-col">
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-center space-y-6">
                <SheetHeader className="text-left">
                  <div className="text-primary font-code text-[9px] tracking-[0.5em] uppercase mb-2">Navigation</div>
                  <SheetTitle className="text-3xl sm:text-4xl font-display font-bold tracking-tighter uppercase leading-none">Menu</SheetTitle>
                  <SheetDescription className="sr-only">Main navigation for Ankur Moran's portfolio.</SheetDescription>
                </SheetHeader>

                <nav className="grid gap-2" aria-label="Mobile navigation">
                  {navLinks.map((link) => (
                    <SheetClose asChild key={link.name}>
                      <Link
                        href={link.href}
                        className={cn(
                          "group flex items-center justify-between p-4 rounded-xl transition-all border",
                          pathname === link.href
                            ? "bg-primary/10 border-primary/30 shadow-[0_0_20px_rgba(255,59,59,0.08)]"
                            : "bg-white/[0.03] border-transparent hover:border-white/8 hover:bg-white/[0.06]"
                        )}
                      >
                        <div className="flex items-center gap-4">
                          <div className={cn(
                            "w-10 h-10 rounded-xl flex items-center justify-center transition-all",
                            pathname === link.href ? "bg-primary text-white" : "bg-white/5 text-primary/60 group-hover:bg-primary/10 group-hover:text-primary"
                          )}>
                            <link.icon className="w-4 h-4" />
                          </div>
                          <div>
                            <p className="text-base font-headline font-bold uppercase tracking-tight leading-none">{link.name}</p>
                            <p className="text-[10px] font-code tracking-widest uppercase text-muted-foreground mt-1">{link.desc}</p>
                          </div>
                        </div>
                        <ChevronRight className={cn(
                          "w-4 h-4 transition-all group-hover:translate-x-1",
                          pathname === link.href ? "text-primary" : "text-muted-foreground/50"
                        )} />
                      </Link>
                    </SheetClose>
                  ))}
                </nav>
              </div>

              <div className="p-5 border-t border-white/5 bg-black/20 flex justify-between items-center">
                <span className="text-[9px] font-code text-muted-foreground/50 tracking-widest">v4.6 · Empire Build</span>
                <div className="flex gap-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                  <div className="w-1.5 h-1.5 rounded-full bg-primary/20" />
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>

      {/* ── Mobile Bottom Nav ── */}
      <nav className="mobile-bottom-nav md:hidden" aria-label="Mobile bottom navigation">
        <div className="flex items-center justify-around px-2 py-2">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={cn(
                "flex flex-col items-center gap-1 px-3 py-2 rounded-xl transition-all min-w-[56px]",
                pathname === link.href
                  ? "text-primary"
                  : "text-muted-foreground/50 hover:text-foreground/70"
              )}
              aria-label={link.name}
            >
              <div className={cn(
                "w-8 h-8 rounded-lg flex items-center justify-center transition-all",
                pathname === link.href ? "bg-primary/15" : ""
              )}>
                <link.icon className="w-4 h-4" />
              </div>
              <span className="text-[9px] font-code uppercase tracking-wide leading-none">{link.name}</span>
              {pathname === link.href && (
                <span className="w-1 h-1 rounded-full bg-primary" />
              )}
            </Link>
          ))}
        </div>
      </nav>
    </>
  );
}
