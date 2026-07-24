"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { GlowCard } from '@/components/ui/glow-card';
import { Zap, Briefcase, TrendingUp, ShieldCheck, Terminal, MessageSquare, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function ManifestoPage() {
  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <div className="max-w-5xl mx-auto py-10 md:py-20 px-4 md:px-6 space-y-12 md:space-y-24 overflow-x-hidden">
      <motion.div 
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        className="text-center space-y-3 md:space-y-6"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary text-[8px] md:text-[10px] font-code uppercase tracking-[0.4em]">
          <ShieldCheck className="w-3 h-3 md:w-4 md:h-4" />
          Architectural Roadmap
        </div>
        <h1 className="text-4xl md:text-8xl font-display font-bold tracking-tighter uppercase text-white">
          Manifesto
        </h1>
      </motion.div>

      <div className="space-y-8 md:space-y-16">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
        >
          <GlowCard className="bg-gradient-to-br from-indigo-500/10 via-purple-500/5 to-transparent border-indigo-500/20 p-5 sm:p-8 md:p-14 space-y-6 relative overflow-hidden">
            <div className="flex items-center gap-4 md:gap-6 relative z-10">
              <div className="p-3 md:p-4 rounded-xl md:rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
                <Zap className="w-6 h-6 md:w-8 md:h-8" />
              </div>
              <h3 className="text-xl sm:text-2xl md:text-4xl font-headline font-bold uppercase text-white tracking-tight">The Experience Pillar</h3>
            </div>
            <div className="space-y-4 text-muted-foreground leading-relaxed text-sm sm:text-base md:text-lg font-light">
              <p>
                By the time I finish Class 10, my working experience and GitHub profile will reflect years of building real-world AI projects. While the traditional path is slow, I have been building from my phone since age 15.
              </p>
              <p>
                My strategy is simple: Applied Experience + Formal Diploma. I am not waiting for a degree to start my career; I am using what I've built to command my own path in the industry.
              </p>
            </div>
          </GlowCard>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
        >
          <GlowCard className="bg-gradient-to-br from-emerald-500/10 via-teal-500/5 to-transparent border-emerald-500/20 p-5 sm:p-8 md:p-14 space-y-6 md:space-y-8 relative overflow-hidden">
            <div className="flex items-center gap-4 md:gap-6 relative z-10">
              <div className="p-3 md:p-4 rounded-xl md:rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                <Briefcase className="w-6 h-6 md:w-8 md:h-8" />
              </div>
              <h3 className="text-xl sm:text-2xl md:text-4xl font-headline font-bold uppercase tracking-tight text-white">Arts & AI Residency Strategy</h3>
            </div>
            <div className="grid lg:grid-cols-2 gap-6 md:gap-10 items-center">
              <div className="space-y-4 md:space-y-6 text-sm sm:text-base md:text-lg leading-relaxed font-light text-muted-foreground">
                <p>
                  My next node is taking <strong className="text-primary font-semibold">Arts in High School</strong> while building high-impact AI infrastructure to qualify for top-tier research programs like the <strong className="text-primary font-semibold">OpenAI or Google AI Residency</strong> without a traditional CS degree.
                </p>
                <div className="p-4 md:p-6 rounded-xl md:rounded-2xl bg-black/40 border border-emerald-500/20 flex flex-col sm:flex-row items-start gap-4 hover:border-emerald-500/40 transition-colors">
                  <TrendingUp className="w-6 h-6 md:w-8 md:h-8 text-emerald-400 mt-1 shrink-0" />
                  <div>
                    <p className="font-bold text-emerald-400 uppercase text-[9px] md:text-xs tracking-widest mb-1">The Applied Directive</p>
                    <p className="text-muted-foreground italic text-xs md:text-sm leading-relaxed">
                      Leveraging my existing portfolio of autonomous agents and GitHub repositories to secure high-value positions at leading tech companies.
                    </p>
                  </div>
                </div>
              </div>
              <div className="bg-emerald-500/5 p-6 md:p-8 rounded-2xl border border-emerald-500/10 relative overflow-hidden group hover:bg-emerald-500/10 transition-colors">
                 <Terminal className="absolute -top-6 -right-6 w-24 h-24 text-emerald-500/10 group-hover:text-emerald-500/20 transition-all" />
                 <h4 className="text-lg md:text-xl font-headline font-bold uppercase mb-2 text-emerald-400 relative z-10">Built on Mobile</h4>
                 <p className="text-xs md:text-sm text-muted-foreground leading-relaxed relative z-10">
                   Imagination is better than degrees. I proved that complex AI systems can be orchestrated from a mobile device.
                 </p>
              </div>
            </div>
          </GlowCard>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
          className="py-6 md:py-12 text-center"
        >
          <p className="text-xl sm:text-3xl md:text-5xl font-display font-bold text-primary italic neon-text px-2 leading-snug tracking-tighter">
            "Experience isn't just about time—it's about what you build with the tools you have."
          </p>
        </motion.div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="pt-6 md:pt-12 flex flex-col items-center space-y-6"
        >
          <div className="w-full flex items-center gap-4">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent to-primary/20" />
            <span className="text-[8px] md:text-[10px] font-code text-primary tracking-[0.4em] uppercase">Return to Core</span>
            <div className="h-px flex-1 bg-gradient-to-l from-transparent to-primary/20" />
          </div>
          
          <Link href="/connect" className="w-full sm:w-auto group flex justify-center">
            <Button size="lg" className="w-full sm:w-auto h-12 sm:h-16 md:h-20 px-6 sm:px-12 bg-primary/10 hover:bg-primary text-white hover:text-black border border-primary/30 rounded-full transition-all duration-300 flex items-center justify-between sm:justify-center gap-4 md:gap-8">
              <div className="text-left">
                <p className="text-[7px] md:text-[9px] font-code tracking-[0.3em] opacity-70 mb-0.5 uppercase">Node 05</p>
                <p className="text-base sm:text-xl md:text-3xl font-display font-bold tracking-tighter uppercase">Connect</p>
              </div>
              <div className="w-7 h-7 sm:w-10 sm:h-10 bg-primary/20 rounded-full flex items-center justify-center transition-all group-hover:bg-black group-hover:text-primary">
                <MessageSquare className="w-3.5 h-3.5 sm:w-5 sm:h-5 group-hover:rotate-12 transition-transform" />
              </div>
            </Button>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
