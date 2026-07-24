"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import {
  ChevronRight,
  User,
  MapPin,
  GraduationCap,
  Calendar,
  Terminal,
  Code2,
  Zap,
  Cpu,
  BrainCircuit,
  Send,
  Rocket,
  Github,
} from 'lucide-react';
import Link from 'next/link';
import { HeroGeometric } from '@/components/ui/shape-landing-hero';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } }
};

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } }
};

export function Hero() {
  const profileInfo = [
    { icon: Calendar, label: "Age", value: "15" },
    { icon: GraduationCap, label: "Grade", value: "Class 10" },
    { icon: MapPin, label: "Location", value: "Assam, India" },
    { icon: User, label: "Status", value: "Active" },
  ];

  const passions = [
    {
      icon: Terminal,
      title: "System Architect",
      desc: "Designing multi-agent LLM systems and Linux server infrastructure.",
      color: "from-rose-500/10 to-transparent"
    },
    {
      icon: Code2,
      title: "AI Builder",
      desc: "High-quality AI orchestration engineered directly from a mobile device.",
      color: "from-orange-500/10 to-transparent"
    },
  ];

  const workFocus = [
    "AI Integration", "AI/ML", "Applied AI Engineering", "Prompt Engineering",
    "AI Architecture", "Python", "MLOps", "AI Agents", "Web Dev", "Bots", "Linux"
  ];

  const stats = [
    { value: "4+", label: "Years Building" },
    { value: "3+", label: "Live Projects" },
    { value: "15", label: "Age" },
    { value: "∞", label: "Ambition" },
  ];

  return (
    <section className="w-full flex flex-col items-center relative overflow-hidden bg-transparent">
      <HeroGeometric
        badge="Founder of Aerocity AI | V4.5"
        title1="ANKUR"
        title2="MORAN"
      />

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-24 lg:space-y-32 pb-16 sm:pb-24 lg:pb-40 relative z-10">

        {/* ── Stats Bar ── */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
          className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4"
        >
          {profileInfo.map((info, i) => (
            <motion.div key={i} variants={fadeUp}>
              <Card className="glass-card p-4 sm:p-5 lg:p-6 flex items-center gap-3 sm:gap-4 group border-white/5 hover:border-primary/30 rounded-xl">
                <div className="w-10 h-10 sm:w-11 sm:h-11 bg-primary/10 rounded-xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all flex-shrink-0">
                  <info.icon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-[9px] sm:text-[10px] font-code text-muted-foreground uppercase tracking-widest leading-none truncate">{info.label}</p>
                  <p className="text-sm sm:text-base lg:text-lg font-display font-bold uppercase mt-1 leading-none">{info.value}</p>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* ── Quick Stats Numbers ── */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
          className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6"
        >
          {stats.map((s, i) => (
            <motion.div key={i} variants={fadeUp} className="text-center p-4 sm:p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-primary/20 transition-all">
              <p className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-primary leading-none">{s.value}</p>
              <p className="text-[9px] sm:text-[10px] font-code uppercase tracking-widest text-muted-foreground mt-2">{s.label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* ── Passion + Focus ── */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 xl:gap-20">
          {/* Passions */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="space-y-6"
          >
            <motion.h3 variants={fadeUp} className="text-base sm:text-xl lg:text-2xl font-display font-bold uppercase tracking-tight flex items-center gap-3">
              <Zap className="text-primary w-5 h-5 sm:w-6 sm:h-6 flex-shrink-0" />
              My Passion
            </motion.h3>
            <div className="grid gap-4">
              {passions.map((p, i) => (
                <motion.div key={i} variants={fadeUp}>
                  <Card className={`glass-card p-5 sm:p-6 lg:p-8 space-y-3 group border-white/5 hover:border-primary/40 rounded-xl bg-gradient-to-br ${p.color}`}>
                    <div className="flex items-center gap-3 text-primary">
                      <div className="p-2.5 bg-primary/10 rounded-xl group-hover:bg-primary group-hover:text-white transition-all">
                        <p.icon className="w-5 h-5" />
                      </div>
                      <span className="text-base sm:text-lg font-headline font-bold uppercase tracking-wide leading-none">{p.title}</span>
                    </div>
                    <p className="text-sm sm:text-base text-muted-foreground font-light leading-relaxed italic border-l-2 border-primary/20 pl-4">
                      {p.desc}
                    </p>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Working Focus */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="space-y-6"
          >
            <motion.h3 variants={fadeUp} className="text-base sm:text-xl lg:text-2xl font-display font-bold uppercase tracking-tight flex items-center gap-3">
              <Cpu className="text-primary w-5 h-5 sm:w-6 sm:h-6 flex-shrink-0" />
              Working Focus
            </motion.h3>

            <motion.div variants={fadeUp} className="flex flex-wrap gap-2">
              {workFocus.map((focus, i) => (
                <span key={i} className="tag-badge cursor-default">
                  {focus}
                </span>
              ))}
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="p-5 sm:p-6 lg:p-8 rounded-2xl bg-primary/5 border border-primary/15 relative overflow-hidden group hover:border-primary/35 transition-all"
            >
              <BrainCircuit className="absolute -bottom-4 -right-4 w-24 h-24 sm:w-32 sm:h-32 text-primary/5 group-hover:text-primary/10 transition-all duration-700" />
              <div className="flex items-center gap-2 mb-3">
                <Rocket className="w-4 h-4 text-primary" />
                <h4 className="text-sm sm:text-base font-headline font-bold uppercase text-primary leading-none">Aerocity AI Mission</h4>
              </div>
              <p className="text-sm sm:text-base text-muted-foreground font-light leading-relaxed italic">
                Architecting the future of neural orchestration through autonomous agents and relentless mobile innovation.
              </p>
            </motion.div>
          </motion.div>
        </div>

        {/* ── CTA Buttons ── */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="flex flex-col items-center gap-6 sm:gap-8 pt-4"
        >
          {/* Divider label */}
          <div className="section-divider w-full max-w-2xl">
            <span className="text-[9px] sm:text-[10px] font-code text-primary tracking-[0.4em] uppercase whitespace-nowrap px-4">
              Explore My Work
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 w-full max-w-3xl">
            {/* AI Lab */}
            <Link href="/ai" className="group sm:col-span-1">
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Button
                  size="lg"
                  className="w-full h-16 sm:h-20 px-5 sm:px-6 btn-primary-gradient rounded-2xl flex items-center justify-between gap-3 border-0"
                >
                  <div className="text-left">
                    <p className="text-[9px] font-code tracking-[0.3em] opacity-75 mb-1 uppercase">Node 01</p>
                    <p className="text-lg sm:text-xl font-display font-bold tracking-tighter uppercase leading-none">AI Lab</p>
                  </div>
                  <div className="w-9 h-9 bg-white/15 rounded-xl flex items-center justify-center group-hover:bg-white/25 transition-all">
                    <ChevronRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </Button>
              </motion.div>
            </Link>

            {/* GitHub */}
            <Link href="https://github.com/ankurmoran-aero" target="_blank" className="group sm:col-span-1">
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Button
                  size="lg"
                  className="w-full h-16 sm:h-20 px-5 sm:px-6 glass-card bg-white/[0.03] hover:bg-white/[0.07] border-white/10 hover:border-white/20 rounded-2xl flex items-center justify-between gap-3"
                >
                  <div className="text-left">
                    <p className="text-[9px] font-code tracking-[0.3em] opacity-60 mb-1 uppercase">Open Source</p>
                    <p className="text-lg sm:text-xl font-display font-bold tracking-tighter uppercase leading-none">GitHub</p>
                  </div>
                  <div className="w-9 h-9 bg-white/5 rounded-xl flex items-center justify-center group-hover:bg-white/10 transition-all">
                    <Github className="w-5 h-5" />
                  </div>
                </Button>
              </motion.div>
            </Link>

            {/* Contact */}
            <Link href="/connect" className="group sm:col-span-2 lg:col-span-1">
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Button
                  size="lg"
                  className="w-full h-16 sm:h-20 px-5 sm:px-6 glass-card bg-white/[0.03] hover:bg-primary hover:text-white border-white/10 hover:border-primary/50 rounded-2xl flex items-center justify-between gap-3 transition-all duration-300"
                >
                  <div className="text-left">
                    <p className="text-[9px] font-code tracking-[0.3em] opacity-60 mb-1 uppercase">Say Hello</p>
                    <p className="text-lg sm:text-xl font-display font-bold tracking-tighter uppercase leading-none">Contact</p>
                  </div>
                  <div className="w-9 h-9 bg-white/5 rounded-xl flex items-center justify-center group-hover:bg-white/15 transition-all">
                    <Send className="w-4 h-4 group-hover:rotate-12 transition-transform" />
                  </div>
                </Button>
              </motion.div>
            </Link>
          </div>

          <p className="text-[9px] sm:text-[10px] font-code text-muted-foreground/30 uppercase tracking-[0.5em] animate-pulse">
            Scroll to explore
          </p>
        </motion.div>
      </div>
    </section>
  );
}
