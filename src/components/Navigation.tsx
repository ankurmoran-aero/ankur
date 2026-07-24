"use client";

import React, { useState, useEffect } from 'react';
import { Menu, Cpu, User, Flame, MessageSquare, Fingerprint } from 'lucide-react';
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
  { name: 'Vision', href: '/manifesto', icon: Flame, desc: 'Roadmap' },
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
      <nav
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled ? "bg-background/80 backdrop-blur-xl border-b border-white/5 py-3" : "bg-transparent py-5"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary group-hover:border-primary/50 transition-colors">
              <Cpu className="w-4 h-4" />
            </div>
            <span className="font-display font-bold text-lg tracking-tight text-white group-hover:text-primary transition-colors">
              ANKUR
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-1 bg-white/5 border border-white/8 rounded-full px-3 py-1.5 backdrop-blur-md">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-200 flex items-center gap-2",
                    active ? "bg-primary text-white shadow-[0_0_15px_rgba(255,59,59,0.3)]" : "text-muted-foreground hover:text-white hover:bg-white/5"
                  )}
                >
                  <link.icon className="w-3.5 h-3.5" />
                  {link.name}
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-3">
            <Link href="/connect" className="hidden sm:block">
              <Button size="sm" className="bg-primary hover:bg-primary/90 text-white rounded-full text-xs px-4">
                Connect
              </Button>
            </Link>

            <Sheet>
              <SheetTrigger asChild className="md:hidden">
                <Button variant="ghost" size="icon" className="w-9 h-9 border border-white/10 rounded-lg">
                  <Menu className="w-4 h-4 text-white" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80 bg-[#0E0E12] border-white/10 text-white p-6">
                <SheetHeader className="text-left mb-6">
                  <SheetTitle className="text-white font-display font-bold text-xl">Navigation</SheetTitle>
                  <SheetDescription className="text-muted-foreground text-xs">Ankur Moran System Nodes</SheetDescription>
                </SheetHeader>
                <div className="flex flex-col gap-2">
                  {navLinks.map((link) => (
                    <SheetClose asChild key={link.href}>
                      <Link
                        href={link.href}
                        className={cn(
                          "flex items-center gap-3 p-3 rounded-xl border transition-all",
                          pathname === link.href ? "bg-primary/10 border-primary/30 text-primary" : "border-white/5 bg-white/5 text-muted-foreground hover:text-white"
                        )}
                      >
                        <link.icon className="w-4 h-4" />
                        <div>
                          <div className="text-sm font-medium text-white">{link.name}</div>
                          <div className="text-[10px] text-muted-foreground">{link.desc}</div>
                        </div>
                      </Link>
                    </SheetClose>
                  ))}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </nav>
    </>
  );
}
