import React from 'react';
import { Github, Instagram, Send, Cpu, Cloud, Mail, ExternalLink } from 'lucide-react';
import Link from 'next/link';

const socials = [
  { icon: Github, href: 'https://github.com/ankurmoran96-openai', label: 'GitHub' },
  { icon: Instagram, href: 'https://instagram.com/ankrdgaf', label: 'Instagram' },
  { icon: Send, href: 'https://t.me/ankurslys', label: 'Telegram' },
  { icon: Mail, href: 'mailto:ankurmoran96@gmail.com', label: 'Email' },
];

const footerLinks = [
  { name: 'About', href: '/about' },
  { name: 'AI Lab', href: '/ai' },
  { name: 'Music', href: '/music' },
  { name: 'Vision', href: '/manifesto' },
  { name: 'Connect', href: '/connect' },
];

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-background relative overflow-hidden">
      {/* Gradient glow at bottom */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_110%,rgba(255,59,59,0.06),transparent)] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* ── Main footer row ── */}
        <div className="py-10 sm:py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">

          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-primary/10 border border-primary/25 rounded-lg flex items-center justify-center">
                <span className="font-display font-bold text-primary text-xs tracking-tighter">AM</span>
              </div>
              <div>
                <p className="text-sm font-display font-bold tracking-tighter uppercase text-foreground/90">Ankur Moran</p>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                  <span className="text-[9px] font-code text-primary tracking-[0.25em] uppercase">Online</span>
                </div>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-muted-foreground font-light leading-relaxed max-w-xs">
              Founding the next generation of neural systems. Building from Assam, India — one commit at a time.
            </p>
          </div>

          {/* Nav links */}
          <div className="space-y-4">
            <p className="text-[9px] font-code text-primary uppercase tracking-[0.4em]">Navigation</p>
            <nav className="grid grid-cols-2 gap-x-4 gap-y-2.5" aria-label="Footer navigation">
              {footerLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-xs sm:text-sm text-muted-foreground hover:text-primary transition-colors font-medium uppercase tracking-wide"
                >
                  {link.name}
                </Link>
              ))}
            </nav>
          </div>

          {/* Socials */}
          <div className="space-y-4">
            <p className="text-[9px] font-code text-primary uppercase tracking-[0.4em]">Connect</p>
            <div className="flex flex-wrap gap-2.5">
              {socials.map((s, i) => (
                <a
                  key={i}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="group relative w-10 h-10 sm:w-11 sm:h-11 rounded-xl border border-primary/15 flex items-center justify-center text-primary/50 hover:text-primary hover:border-primary/40 transition-all duration-300 hover:-translate-y-1 bg-card/30 hover:bg-primary/10 hover:shadow-[0_0_16px_rgba(255,59,59,0.15)]"
                >
                  <s.icon className="w-4 h-4 relative z-10" />
                </a>
              ))}
            </div>
            <div className="space-y-1.5">
              <a
                href="mailto:ankurmoran96@gmail.com"
                className="text-xs text-muted-foreground hover:text-primary transition-colors flex items-center gap-1.5 group"
              >
                <Mail className="w-3 h-3 group-hover:text-primary transition-colors" />
                ankurmoran96@gmail.com
              </a>
            </div>
          </div>
        </div>

        {/* ── Bottom bar ── */}
        <div className="py-5 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-6">
          <div className="flex flex-wrap justify-center sm:justify-start items-center gap-x-4 gap-y-2 text-[9px] sm:text-[10px] font-code uppercase tracking-wider text-muted-foreground/50">
            <span className="flex items-center gap-1.5">
              <Cpu className="w-3 h-3 text-primary/40" />
              Aerocity Cloud PaaS
            </span>
            <span className="hidden sm:block text-primary/20">·</span>
            <span>Class 10 → Polytechnic</span>
            <span className="hidden sm:block text-primary/20">·</span>
            <span className="flex items-center gap-1.5">
              <Cloud className="w-3 h-3 text-primary/40" />
              v4.6 Active
            </span>
          </div>
          <p className="text-[9px] sm:text-[10px] text-muted-foreground/30 font-code uppercase tracking-[0.2em] whitespace-nowrap">
            © {new Date().getFullYear()} Ankur Moran · All Nodes Active
          </p>
        </div>
      </div>
    </footer>
  );
}