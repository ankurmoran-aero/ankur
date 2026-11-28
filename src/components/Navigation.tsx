"use client";

import { useState } from "react";
import Link from "next/link";
import { Mail, Menu, X } from "lucide-react";

const links = [
  { name: "Work", href: "/#work" },
  { name: "About", href: "/#about" },
  { name: "Contact", href: "/#contact" },
];

export function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 px-4 pt-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <nav
          aria-label="Primary"
          className="glass-bar flex h-14 items-center justify-between rounded-xl px-4"
        >
          <Link
            href="/"
            className="flex items-center gap-2.5 text-[16px] font-medium tracking-[-0.01em] text-[#f2f2f5] transition-colors duration-150 hover:text-white"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 18 18"
              fill="none"
              aria-hidden="true"
              className="text-[#f2f2f5]"
            >
              <rect
                x="1.5"
                y="2.5"
                width="15"
                height="13"
                rx="3"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <path
                d="M5.5 7.5L8 9.5L5.5 11.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M9.5 11.5H12.5"
                stroke="#38bdf8"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
            <span>Ankur Moran</span>
          </Link>

          <div className="hidden items-center gap-1 sm:flex">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="flex h-9 items-center rounded-lg px-3 text-[14px] font-normal text-[#9a9aa6] transition-[color,background-color] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-white/[0.05] hover:text-[#f2f2f5]"
              >
                {l.name}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <a
              href="mailto:ankurmoran96@gmail.com"
              className="hidden h-9 items-center gap-2 rounded-lg border border-white/[0.09] bg-white/[0.04] px-3.5 text-[13px] font-medium text-[#f2f2f5] transition-[background-color,border-color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-white/[0.18] hover:bg-white/[0.08] active:scale-[0.98] sm:inline-flex"
            >
              <Mail className="h-4 w-4 text-[#9a9aa6]" strokeWidth={1.5} />
              <span>Email</span>
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.09] bg-white/[0.04] text-[#f2f2f5] transition-[background-color,border-color] duration-150 hover:bg-white/[0.08] sm:hidden"
            >
              {menuOpen ? (
                <X className="h-4 w-4" strokeWidth={1.5} />
              ) : (
                <Menu className="h-4 w-4" strokeWidth={1.5} />
              )}
            </button>
          </div>
        </nav>

        {menuOpen && (
          <div className="glass-bar mt-2 rounded-xl p-2 sm:hidden">
            <div className="flex flex-col gap-1">
              {links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex h-10 items-center rounded-lg px-3 text-[14px] text-[#9a9aa6] transition-[color,background-color] duration-150 hover:bg-white/[0.05] hover:text-[#f2f2f5]"
                >
                  {l.name}
                </Link>
              ))}
              <a
                href="mailto:ankurmoran96@gmail.com"
                onClick={() => setMenuOpen(false)}
                className="mt-1 flex h-10 items-center gap-2 rounded-lg border border-white/[0.08] bg-white/[0.04] px-3 text-[14px] font-medium text-[#f2f2f5]"
              >
                <Mail className="h-4 w-4 text-[#9a9aa6]" strokeWidth={1.5} />
                <span>ankurmoran96@gmail.com</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
