"use client";

import Link from "next/link";

const links = [
  { name: "Work", href: "/#work" },
  { name: "About", href: "/#about" },
  { name: "Contact", href: "/#contact" },
];

export function Navigation() {
  return (
    <header className="fixed top-0 inset-x-0 z-50 px-4 pt-4">
      <nav className="mx-auto max-w-6xl flex items-center justify-between rounded-full border border-white/10 bg-[#0b0b0c]/70 backdrop-blur-xl pl-5 pr-2 py-2">
        <Link href="/" className="font-serif text-xl text-white">
          ankur<span className="text-[var(--accent)]">.</span>
        </Link>
        <div className="flex items-center gap-1">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="px-3 sm:px-4 py-2 rounded-full font-mono text-[11px] sm:text-xs uppercase tracking-widest text-white/60 hover:text-white hover:bg-white/5 transition"
            >
              {l.name}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
