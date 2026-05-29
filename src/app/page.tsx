"use client";

import EtherealBeamsHero from '@/components/ui/ethereal-beams-hero';
import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  Fingerprint, Cpu, Music2, Flame, MessageSquare, User,
  Terminal, Rocket, BrainCircuit, ChevronRight, Zap, Star
} from 'lucide-react';

const sections = [
  {
    id: 'profile',
    href: '/profile',
    icon: Fingerprint,
    code: 'NODE_01',
    label: 'Profile Core',
    desc: 'Identity, stats, and engineering DNA. The full Ankur Moran dossier.',
    accent: 'from-primary/20 to-primary/5',
    border: 'hover:border-primary/50',
  },
  {
    id: 'ai',
    href: '/ai',
    icon: BrainCircuit,
    code: 'NODE_02',
    label: 'AI Lab',
    desc: 'Aerocity Cloud, Anikah, Daisy — the full autonomous intelligence stack.',
    accent: 'from-orange-500/15 to-transparent',
    border: 'hover:border-orange-500/40',
  },
  {
    id: 'about',
    href: '/about',
    icon: User,
    code: 'NODE_03',
    label: 'About',
    desc: 'The origin story. Termux, mobile Linux, and zero shortcuts taken.',
    accent: 'from-blue-500/15 to-transparent',
    border: 'hover:border-blue-500/40',
  },
  {
    id: 'music',
    href: '/music',
    icon: Music2,
    code: 'NODE_04',
    label: 'Music',
    desc: 'Vocal architecture — harmonies, originals, and stage presence.',
    accent: 'from-rose-500/15 to-transparent',
    border: 'hover:border-rose-500/40',
  },
  {
    id: 'manifesto',
    href: '/manifesto',
    icon: Flame,
    code: 'NODE_05',
    label: 'Vision',
    desc: 'The Manifesto. God Mode by 18. Staff Architect at the frontier.',
    accent: 'from-amber-500/15 to-transparent',
    border: 'hover:border-amber-500/40',
  },
  {
    id: 'connect',
    href: '/connect',
    icon: MessageSquare,
    code: 'NODE_06',
    label: 'Connect',
    desc: 'Reach the Architect. Direct line to Ankur Moran.',
    accent: 'from-emerald-500/15 to-transparent',
    border: 'hover:border-emerald-500/40',
  },
];

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

export default function Home() {
  return (
    <div className="flex flex-col w-full min-h-screen bg-[#0E0E12]">
      {/* ── HERO ── */}
      <EtherealBeamsHero />

      {/* ── SYSTEM OVERVIEW STRIP ── */}
      <div className="relative z-10 w-full border-y border-white/5 bg-black/40 backdrop-blur-xl py-4 overflow-hidden">
        <div className="flex gap-12 items-center animate-scroll-x whitespace-nowrap select-none px-8">
          {[
            '◈ AEROCITY AI ECOSYSTEM', '◈ AUTONOMOUS AGENTS', '◈ MULTI-AGENT ORCHESTRATION',
            '◈ DOCKER PaaS', '◈ MOBILE-NATIVE ENGINEERING', '◈ CLASS 10 // ASSAM, INDIA',
            '◈ AEROCITY AI ECOSYSTEM', '◈ AUTONOMOUS AGENTS', '◈ MULTI-AGENT ORCHESTRATION',
            '◈ DOCKER PaaS', '◈ MOBILE-NATIVE ENGINEERING', '◈ CLASS 10 // ASSAM, INDIA',
          ].map((t, i) => (
            <span key={i} className="text-[9px] md:text-[11px] font-code tracking-[0.3em] text-primary/60 uppercase">
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* ── INTRO / MISSION BLOCK ── */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        variants={stagger}
        className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-8 py-20 md:py-28"
      >
        <motion.div variants={fadeUp} className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/5 border border-white/8 px-4 py-1.5 text-[10px] font-code uppercase tracking-widest text-primary">
          <Zap className="w-3 h-3 animate-pulse" />
          SYSTEM ARCHITECTURE // AEROCITY MISSION
        </motion.div>
        <motion.h2 variants={fadeUp} className="text-4xl md:text-6xl lg:text-7xl font-display font-bold tracking-tighter uppercase leading-[0.92] text-white mb-6">
          Building the future<br />
          <span className="bg-gradient-to-r from-primary via-white to-primary/60 bg-clip-text text-transparent neon-text">
            from a phone.
          </span>
        </motion.h2>
        <motion.p variants={fadeUp} className="max-w-2xl text-muted-foreground text-base md:text-lg leading-relaxed font-light">
          Ankur Moran is a 14-year-old AI Infrastructure Architect from Assam, India. 
          He engineered Aerocity Cloud — a full PaaS with self-healing agents, Docker orchestration, and multi-LLM pipelines — 
          entirely from a mobile phone running Termux. No excuses. No shortcuts. Pure architecture.
        </motion.p>
      </motion.section>

      {/* ── SECTION NAVIGATION GRID ── */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-60px' }}
        variants={stagger}
        className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-8 pb-24 md:pb-32"
      >
        <motion.div variants={fadeUp} className="mb-12 flex items-center gap-4">
          <Terminal className="w-5 h-5 text-primary" />
          <span className="text-[10px] font-code tracking-[0.4em] text-primary/80 uppercase">System Nodes — Select a module</span>
          <div className="flex-1 h-px bg-gradient-to-r from-primary/20 to-transparent" />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {sections.map((sec, i) => (
            <motion.div key={sec.id} variants={fadeUp}>
              <Link href={sec.href} className="group block h-full">
                <div
                  className={`
                    relative h-full min-h-[180px] rounded-2xl p-6 md:p-7 border border-white/8
                    bg-gradient-to-br ${sec.accent} backdrop-blur-sm
                    ${sec.border}
                    transition-all duration-300 overflow-hidden
                    hover:shadow-[0_8px_40px_rgba(0,0,0,0.4)]
                    hover:-translate-y-1
                  `}
                >
                  {/* Background grid lines */}
                  <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(rgba(255,255,255,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.5)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none rounded-2xl" />

                  <div className="relative z-10 flex flex-col h-full gap-4">
                    <div className="flex items-start justify-between">
                      <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/8 flex items-center justify-center text-primary group-hover:scale-110 group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-all duration-300">
                        <sec.icon className="w-5 h-5" />
                      </div>
                      <span className="text-[8px] font-code tracking-[0.4em] text-muted-foreground/50 uppercase">
                        {sec.code}
                      </span>
                    </div>

                    <div className="flex-1">
                      <h3 className="text-lg md:text-xl font-display font-bold uppercase tracking-tight text-white mb-2 group-hover:text-primary transition-colors">
                        {sec.label}
                      </h3>
                      <p className="text-xs md:text-sm text-muted-foreground font-light leading-relaxed">
                        {sec.desc}
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5 text-[10px] font-code text-muted-foreground/40 uppercase tracking-widest group-hover:text-primary/70 transition-colors">
                      <span>Access node</span>
                      <ChevronRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* ── BOTTOM CTA ── */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
        className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-8 pb-32"
      >
        <div className="rounded-2xl border border-primary/15 bg-gradient-to-br from-primary/5 to-transparent p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
          <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-primary/5 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-8 -left-8 w-48 h-48 rounded-full bg-primary/3 blur-2xl pointer-events-none" />

          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-3">
              <Star className="w-4 h-4 text-primary fill-primary animate-pulse" />
              <span className="text-[10px] font-code tracking-widest text-primary uppercase">Direct Access</span>
            </div>
            <h3 className="text-2xl md:text-3xl font-display font-bold uppercase tracking-tight text-white">
              Want to know more?
            </h3>
            <p className="text-sm text-muted-foreground mt-2 font-light max-w-sm">
              Use the AI assistant (bottom-right) or connect directly. The Architect is listening.
            </p>
          </div>

          <div className="relative z-10 flex flex-col sm:flex-row gap-3 shrink-0">
            <Link href="/connect">
              <button className="btn-primary-gradient rounded-xl px-6 py-3.5 text-sm font-bold uppercase tracking-widest text-white flex items-center gap-2 transition-all">
                <MessageSquare className="w-4 h-4" />
                Connect
              </button>
            </Link>
            <Link href="/ai">
              <button className="rounded-xl px-6 py-3.5 text-sm font-bold uppercase tracking-widest text-white border border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20 flex items-center gap-2 transition-all">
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
