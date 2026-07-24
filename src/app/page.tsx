"use client";
import EtherealBeamsHero from "@/components/ui/ethereal-beams-hero";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  Fingerprint, Cpu, Music2, Flame, MessageSquare, User,
  Terminal, Rocket, BrainCircuit, ChevronRight, Zap, Star
} from "lucide-react";

const sections = [
  {
    id: "profile",
    href: "/profile",
    icon: Fingerprint,
    code: "NODE_01",
    label: "Profile Core",
    desc: "Identity, stats, and engineering DNA. The full Ankur Moran dossier.",
    accent: "from-primary/20 to-primary/5",
    border: "hover:border-primary/50",
  },
  {
    id: "ai",
    href: "/ai",
    icon: BrainCircuit,
    code: "NODE_02",
    label: "AI Lab",
    desc: "Aerocity Cloud, Anikah, Daisy — autonomous intelligence stack.",
    accent: "from-orange-500/15 to-transparent",
    border: "hover:border-orange-500/40",
  },
  {
    id: "about",
    href: "/about",
    icon: User,
    code: "NODE_03",
    label: "About",
    desc: "Origin story. Termux, mobile Linux, zero shortcuts.",
    accent: "from-blue-500/15 to-transparent",
    border: "hover:border-blue-500/40",
  },
  {
    id: "music",
    href: "/music",
    icon: Music2,
    code: "NODE_04",
    label: "Music",
    desc: "Vocal architecture — harmonies, originals, and stage presence.",
    accent: "from-rose-500/15 to-transparent",
    border: "hover:border-rose-500/40",
  },
  {
    id: "manifesto",
    href: "/manifesto",
    icon: Flame,
    code: "NODE_05",
    label: "Vision",
    desc: "The Manifesto. God Mode by 18. Staff Architect at the frontier.",
    accent: "from-amber-500/15 to-transparent",
    border: "hover:border-amber-500/40",
  },
  {
    id: "connect",
    href: "/connect",
    icon: MessageSquare,
    code: "NODE_06",
    label: "Connect",
    desc: "Reach the Architect. Direct line to Ankur Moran.",
    accent: "from-emerald-500/15 to-transparent",
    border: "hover:border-emerald-500/40",
  },
];

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.05 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } },
};

export default function Home() {
  return (
    <div className="flex flex-col w-full min-h-screen bg-[#0E0E12] overflow-x-hidden">
      <EtherealBeamsHero />

      <div className="relative z-10 w-full border-y border-white/5 bg-black/40 backdrop-blur-xl py-3 overflow-hidden">
        <div className="flex gap-8 md:gap-12 items-center animate-scroll-x whitespace-nowrap select-none px-4 md:px-8">
          {[
            "◈ AEROCITY AI ECOSYSTEM", "◈ AUTONOMOUS AGENTS", "◈ MULTI-AGENT ORCHESTRATION",
            "◈ DOCKER PaaS", "◈ MOBILE-NATIVE ENGINEERING", "◈ CLASS 10 // ASSAM, INDIA",
            "◈ AEROCITY AI ECOSYSTEM", "◈ AUTONOMOUS AGENTS", "◈ MULTI-AGENT ORCHESTRATION",
            "◈ DOCKER PaaS", "◈ MOBILE-NATIVE ENGINEERING", "◈ CLASS 10 // ASSAM, INDIA",
          ].map((t, i) => (
            <span key={i} className="text-[9px] md:text-[11px] font-code tracking-[0.25em] text-primary/70 uppercase">
              {t}
            </span>
          ))}
        </div>
      </div>

      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-40px" }}
        variants={stagger}
        className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-24"
      >
        <motion.div variants={fadeUp} className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/5 border border-white/10 px-3 py-1 text-[9px] sm:text-[10px] font-code uppercase tracking-widest text-primary">
          <Zap className="w-3 h-3 animate-pulse" />
          SYSTEM ARCHITECTURE // AEROCITY MISSION
        </motion.div>
        <motion.h2 variants={fadeUp} className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-bold tracking-tighter uppercase leading-[0.95] text-white mb-4 md:mb-6">
          Building the future<br />
          <span className="bg-gradient-to-r from-primary via-white to-primary/60 bg-clip-text text-transparent neon-text">
            from a phone.
          </span>
        </motion.h2>
        <motion.p variants={fadeUp} className="max-w-2xl text-muted-foreground text-sm sm:text-base md:text-lg leading-relaxed font-light">
          Ankur Moran is a 15-year-old AI Infrastructure Architect from Assam, India. 
          He engineered Aerocity Cloud — a full PaaS with self-healing agents, Docker orchestration, and multi-LLM pipelines — 
          entirely from a mobile phone running Termux. No shortcuts. Pure architecture.
        </motion.p>
      </motion.section>

      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-40px" }}
        variants={stagger}
        className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 md:pb-28"
      >
        <motion.div variants={fadeUp} className="mb-6 flex items-center gap-3 sm:gap-4">
          <Terminal className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
          <span className="text-[9px] sm:text-[10px] font-code tracking-[0.3em] text-primary/80 uppercase">System Nodes — Select a module</span>
          <div className="flex-1 h-px bg-gradient-to-r from-primary/20 to-transparent" />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4 md:gap-5">
          {sections.map((sec) => (
            <motion.div key={sec.id} variants={fadeUp}>
              <Link href={sec.href} className="group block h-full">
                <div
                  style={{ willChange: "transform" }}
                  className={}
                >
                  <div className="relative z-10 flex flex-col h-full justify-between gap-3 sm:gap-4">
                    <div className="flex items-center justify-between">
                      <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-lg sm:rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-200">
                        <sec.icon className="w-4 h-4 sm:w-5 sm:h-5" />
                      </div>
                      <span className="text-[8px] font-code tracking-[0.3em] text-muted-foreground/60 uppercase">
                        {sec.code}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-base sm:text-lg md:text-xl font-display font-bold uppercase tracking-tight text-white mb-1 group-hover:text-primary transition-colors">
                        {sec.label}
                      </h3>
                      <p className="text-xs sm:text-sm text-muted-foreground font-light leading-snug line-clamp-2">
                        {sec.desc}
                      </p>
                    </div>

                    <div className="flex items-center gap-1 text-[9px] sm:text-[10px] font-code text-primary/70 uppercase tracking-wider">
                      <span>Access node</span>
                      <ChevronRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </motion.section>

      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
        className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 md:pb-32"
      >
        <div className="rounded-xl sm:rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/10 via-black/40 to-transparent p-6 sm:p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden backdrop-blur-xl">
          <div className="relative z-10 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
              <Star className="w-3.5 h-3.5 text-primary fill-primary animate-pulse" />
              <span className="text-[9px] sm:text-[10px] font-code tracking-widest text-primary uppercase">Direct Access</span>
            </div>
            <h3 className="text-xl sm:text-2xl md:text-3xl font-display font-bold uppercase tracking-tight text-white">
              Want to connect?
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground mt-1.5 font-light max-w-sm mx-auto md:mx-0">
              Explore the AI Lab or reach out directly to Ankur Moran.
            </p>
          </div>

          <div className="relative z-10 flex flex-row gap-3 w-full sm:w-auto shrink-0 justify-center">
            <Link href="/connect" className="flex-1 sm:flex-initial">
              <button className="w-full sm:w-auto rounded-xl px-5 py-3 text-xs sm:text-sm font-bold uppercase tracking-widest text-white bg-primary hover:bg-primary/90 shadow-[0_0_20px_rgba(255,59,59,0.4)] flex items-center justify-center gap-2 transition-all active:scale-95">
                <MessageSquare className="w-4 h-4" />
                Connect
              </button>
            </Link>
            <Link href="/ai" className="flex-1 sm:flex-initial">
              <button className="w-full sm:w-auto rounded-xl px-5 py-3 text-xs sm:text-sm font-bold uppercase tracking-widest text-white border border-white/15 bg-white/5 hover:bg-white/10 flex items-center justify-center gap-2 transition-all active:scale-95">
                <Rocket className="w-4 h-4" />
                AI Lab
              </button>
            </Link>
          </div>
        </div>
      </motion.section>
    </div>
  );
}
