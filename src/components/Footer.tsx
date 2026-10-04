export function Footer() {
  return (
    <footer className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8 py-10 border-t border-white/10 flex flex-col sm:flex-row gap-2 justify-between font-mono text-xs text-white/40">
      <span>© {new Date().getFullYear()} Ankur Moran</span>
      <span>Built with Next.js · Assam, India</span>
    </footer>
  );
}
