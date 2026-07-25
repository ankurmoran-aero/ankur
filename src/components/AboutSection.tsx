"use client";

import React from 'react';
import { GlowCard } from '@/components/ui/glow-card';
import { Rocket, Brain, Cpu, Fingerprint, GraduationCap, ArrowRight, Zap, Shield, Globe } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
};

const stagger = {
  visible: { transition: { staggerChildren: 0.12 } }
};

const cards = [
  {
    icon: GraduationCap,
    title: "Applied Experience",
    desc: "I'll have around 3 years of real builds by the time I finish 12th. Code that runs in production teaches you more than any classroom.",
    tag: "Education",
  },
  {
    icon: Cpu,
    title: "Linux Environment",
    desc: "Comfortable with Docker, Python scripting, and setting up server environments from the ground up.",
    tag: "Engineering",
  },
  {
    icon: Brain,
    title: "Backend & API Tooling",
    desc: "Most of what I build is backend — API wrappers, bots, automation tools. TypeScript and Python are my main languages.",
    tag: "AI/ML",
  },
];

export function AboutSection() {
  return (
    <section className="py-14 sm:py-20 lg:py-28 px-4 sm:px-6 lg:px-8 relative overflow-hidden min-h-screen flex items-center">
      <div className="max-w-6xl mx-auto w-full space-y-14 sm:space-y-20 lg:space-y-28">

        {/* ── Header block ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-start">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="space-y-8"
          >
            <motion.div variants={fadeUp} className="space-y-5">
              <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-lg border border-primary/20 bg-primary/5 text-primary text-[10px] font-code uppercase tracking-[0.4em]">
                <Fingerprint className="w-3.5 h-3.5" />
                About Me
              </div>

              <h2 className="text-4xl sm:text-6xl lg:text-7xl xl:text-8xl font-display font-bold leading-none tracking-tighter uppercase">
                Ankur{" "}
                <span className="text-primary/50 block sm:inline">Moran.</span>
              </h2>

              <blockquote className="text-sm sm:text-base lg:text-lg text-muted-foreground leading-relaxed font-light border-l-2 border-primary/25 pl-5 italic">
                I'm a 15-year-old developer from Assam, India. I've been writing code seriously for about a year now — building Telegram bots, cloud deployments, and backend tools. Currently in Class 10.
              </blockquote>

              <p className="text-sm sm:text-base text-muted-foreground font-light leading-relaxed">
                My strategy is unique: While pursuing my{" "}
                <strong className="text-foreground/90 font-semibold">Arts Stream & AI Residency Strategy</strong>
                , I'm leveraging years of self-taught AI architecture experience to command high-value roles in applied engineering.
              </p>
            </motion.div>

            {/* ── Inline stats ── */}
            <motion.div variants={fadeUp} className="flex items-center gap-6 sm:gap-10">
              <div className="space-y-1">
                <p className="text-[9px] font-code uppercase text-primary/60 tracking-widest">Current</p>
                <p className="text-xl sm:text-2xl font-display font-bold uppercase">Class 10</p>
              </div>
              <div className="w-px h-10 bg-white/10" />
              <div className="space-y-1">
                <p className="text-[9px] font-code uppercase text-primary/60 tracking-widest">Educational Plan</p>
                <p className="text-xl sm:text-2xl font-display font-bold uppercase text-primary">Arts Track</p>
              </div>
              <div className="w-px h-10 bg-white/10" />
              <div className="space-y-1">
                <p className="text-[9px] font-code uppercase text-primary/60 tracking-widest">Location</p>
                <p className="text-xl sm:text-2xl font-display font-bold uppercase">Assam</p>
              </div>
            </motion.div>

            {/* ── Trait pills ── */}
            <motion.div variants={fadeUp} className="flex flex-wrap gap-2">
              {["Python", "TypeScript", "Docker", "Linux", "Open Source"].map((t) => (
                <span key={t} className="tag-badge">{t}</span>
              ))}
            </motion.div>
          </motion.div>

          {/* ── Cards column ── */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid gap-4 sm:gap-5"
          >
            {cards.map((c, i) => (
              <motion.div key={i} variants={fadeUp}>
                <GlowCard className="bg-white/[0.02] p-5 sm:p-6 space-y-4 group rounded-xl">
                  <div className="flex items-start justify-between gap-3">
                    <div className="w-11 h-11 bg-primary/10 border border-primary/20 rounded-xl flex items-center justify-center text-primary transition-all group-hover:bg-primary group-hover:text-white flex-shrink-0">
                      <c.icon className="w-5 h-5" />
                    </div>
                    <span className="text-[8px] font-code uppercase tracking-widest text-primary/50 border border-primary/15 rounded-md px-2 py-1 mt-1">
                      {c.tag}
                    </span>
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="text-lg sm:text-xl font-headline font-bold uppercase tracking-tight">{c.title}</h3>
                    <p className="text-sm text-muted-foreground font-light leading-relaxed">{c.desc}</p>
                  </div>
                </GlowCard>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* ── Highlights row ── */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 border-t border-white/5 pt-10 sm:pt-14"
        >
          {[
            { icon: Zap, title: "Self-Taught", desc: "Started from scratch with no courses or bootcamps. Just broke things, fixed them, and repeated." },
            { icon: Shield, title: "Backend Automation", desc: "Building reliable Telegram bots and server utilities." },
            { icon: Globe, title: "Future Goals", desc: "The goal is to have a solid body of work by 18. OpenAI and Google have programs that look at what you've built, not where you studied." },
          ].map((h, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              className="flex items-start gap-4 p-5 sm:p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-primary/15 transition-all group"
            >
              <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all flex-shrink-0 mt-0.5">
                <h.icon className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-headline font-bold uppercase tracking-tight mb-1">{h.title}</h4>
                <p className="text-xs sm:text-sm text-muted-foreground font-light leading-relaxed">{h.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* ── CTA ── */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="flex flex-col items-center gap-6"
        >
          <div className="section-divider w-full max-w-xl">
            <span className="text-[9px] font-code text-primary tracking-[0.5em] uppercase whitespace-nowrap px-4">
              See My AI Projects
            </span>
          </div>

          <Link href="/ai" className="group">
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button
                size="lg"
                className="h-14 sm:h-16 px-8 sm:px-12 btn-primary-gradient rounded-2xl flex items-center gap-4 border-0 text-white"
              >
                <div className="text-left">
                  <p className="text-[9px] font-code tracking-[0.3em] opacity-80 mb-0.5 uppercase">Next Section</p>
                  <p className="text-lg sm:text-xl font-display font-bold tracking-tighter uppercase leading-none">AI Lab</p>
                </div>
                <div className="w-9 h-9 bg-white/15 rounded-xl flex items-center justify-center group-hover:bg-white/25 transition-all">
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </Button>
            </motion.div>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
