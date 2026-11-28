export function Footer() {
  return (
    <footer className="relative z-10 mx-auto max-w-6xl px-4 pb-10 sm:px-6">
      <div className="flex flex-col justify-between gap-3 border-t border-white/[0.07] pt-8 text-[13px] text-[#6c6c78] sm:flex-row sm:items-center">
        <span>© {new Date().getFullYear()} Ankur Moran</span>
        <span className="font-mono text-[12px]">
          Assam, India · Aerocity AI
        </span>
      </div>
    </footer>
  );
}
