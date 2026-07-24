import React from 'react';
import { Github, Instagram, Send, Mail } from 'lucide-react';
import Link from 'next/link';

const socials = [
  { icon: Github, href: 'https://github.com/ankurmoran-aero', label: 'GitHub' },
  { icon: Instagram, href: 'https://instagram.com/ankurluvscoding', label: 'Instagram' },
  { icon: Send, href: 'https://t.me/ankurslys', label: 'Telegram' },
  { icon: Mail, href: 'mailto:ankurmoran96@gmail.com', label: 'Email' },
];

const footerLinks = [
  { name: 'Profile', href: '/profile' },
  { name: 'About', href: '/about' },
  { name: 'AI Lab', href: '/ai' },
  { name: 'Vision', href: '/manifesto' },
  { name: 'Connect', href: '/connect' },
];

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-[#0E0E12] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <span className="font-display font-bold text-white text-lg">ANKUR MORAN</span>
          <span className="text-xs text-muted-foreground">© 2026</span>
        </div>

        <div className="flex items-center gap-6 text-xs text-muted-foreground">
          {footerLinks.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-white transition-colors">
              {link.name}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3">
          {socials.map((s, i) => (
            <a key={i} href={s.href} target="_blank" rel="noreferrer" className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-muted-foreground hover:text-white hover:border-primary transition-all">
              <s.icon className="w-4 h-4" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
