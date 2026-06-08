"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { GlowCard } from '@/components/ui/glow-card';
import { Zap, Briefcase, TrendingUp, Lightbulb, ShieldCheck, Home, Flame, Terminal, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function ManifestoPage() {
  const fadeUp = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <div className="max-w-5xl mx-auto py-24 px-6 space-y-40 animate-in fade-in duration-1000">
      <div className="scanline" />
      
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
        className="text-center space-y-6"
      >
        <h1 className="text-primary font-code font-bold text-xs tracking-[0.6em] uppercase">Architectural Roadmap</h1>
        <h2 className="text-5xl md:text-9xl font-display font-bold tracking-tighter uppercase">Manifesto</h2>
      </motion.div>

      <div className="space-y-40">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
        >
          <GlowCard className="bg-gradient-to-br from-indigo-500/10 via-purple-500/5 to-transparent border-indigo-500/20 p-8 md:p-20 space-y-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 opacity-[0.03] pointer-events-none hidden md:block">
              <Zap className="w-96 h-96 text-indigo-400" />
            </div>
            <div className="flex items-center gap-6 relative z-10">
              <div className="p-4 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
                <Zap className="w-8 h-8" />
              </div>
              <h3 className="text-3xl md:text-4xl font-headline font-bold uppercase text-white tracking-tight">The Experience Pillar</h3>
            </div>
            <div className="space-y-6 text-muted-foreground leading-relaxed text-xl font-light">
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
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
        >
          <GlowCard className="bg-gradient-to-br from-emerald-500/10 via-teal-500/5 to-transparent border-emerald-500/20 p-8 md:p-20 space-y-12 relative overflow-hidden">
            <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 opacity-[0.03] pointer-events-none hidden md:block">
              <Briefcase className="w-96 h-96 text-emerald-400" />
            </div>
            <div className="flex items-center gap-6 relative z-10">
              <div className="p-5 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                <Briefcase className="w-10 h-10" />
              </div>
              <h3 className="text-4xl md:text-5xl font-headline font-bold uppercase tracking-tight text-white">Polytechnic Strategy</h3>
            </div>
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-8 text-xl leading-relaxed font-light text-muted-foreground">
                <p>
                  My next node is a <strong className="text-primary">Diploma in Polytechnic</strong>. This will provide the technical certification I need to bridge my self-taught AI expertise with industry standards.
                </p>
                <div className="p-6 md:p-8 rounded-2xl bg-black/40 border border-emerald-500/20 flex flex-col md:flex-row items-start gap-6 md:gap-8 hover:border-emerald-500/40 transition-colors">
                  <TrendingUp className="w-10 h-10 text-emerald-400 mt-1 shrink-0" />
                  <div>
                    <p className="font-bold text-emerald-400 uppercase text-xs tracking-widest mb-2">The Applied Directive</p>
                    <p className="text-muted-foreground italic leading-relaxed">
                      I will leverage my existing portfolio of autonomous agents and GitHub repositories to secure high-value positions at leading tech companies while pursuing my diploma.
                    </p>
                  </div>
                </div>
              </div>
              <div className="bg-emerald-500/5 p-8 md:p-12 rounded-3xl border border-emerald-500/10 relative overflow-hidden group hover:bg-emerald-500/10 transition-colors">
                 <Terminal className="absolute -top-10 -right-10 w-40 h-40 text-emerald-500/10 group-hover:text-emerald-500/20 transition-all group-hover:scale-110 group-hover:rotate-12" />
                 <h4 className="text-2xl font-headline font-bold uppercase mb-4 text-emerald-400 relative z-10">Built on Mobile</h4>
                 <p className="text-muted-foreground leading-relaxed relative z-10">
                   Imagination is better than degrees. I proved that complex AI systems can be orchestrated from a mobile device. This level of adaptability and resourcefulness is my greatest asset.
                 </p>
              </div>
            </div>
          </GlowCard>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          variants={fadeUp}
          className="py-24 text-center"
        >
          <div className="inline-block relative">
            <p className="text-4xl md:text-7xl font-display font-bold text-primary italic neon-text px-4 leading-tight tracking-tighter">
              "Experience isn't just about time—it's about what you build with the tools you have."
            </p>
          </div>
        </motion.div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="pt-24 flex flex-col items-center space-y-12"
        >
          <div className="w-full flex items-center gap-8">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent to-primary/20" />
            <span className="text-[10px] font-code text-primary tracking-[0.6em] uppercase">Return to Core</span>
            <div className="h-px flex-1 bg-gradient-to-l from-transparent to-primary/20" />
          </div>
          
          <Link href="/connect" className="group">
            <Button size="lg" className="h-14 md:h-24 px-6 md:px-16 glass-card bg-primary/5 hover:bg-primary hover:text-background border-primary/20 rounded-full transition-all duration-700 flex items-center gap-4 md:gap-8 group">
              <div className="text-left">
                <p className="text-[7px] md:text-[9px] font-code tracking-[0.4em] opacity-60 mb-1 uppercase">Node 05</p>
                <p className="text-lg md:text-4xl font-display font-bold tracking-tighter uppercase">Connect</p>
              </div>
              <div className="w-8 h-8 md:w-14 md:h-14 bg-primary/10 rounded-full flex items-center justify-center transition-all group-hover:bg-background group-hover:text-primary">
                <MessageSquare className="w-4 h-4 md:w-6 md:h-6 group-hover:rotate-12 transition-transform" />
              </div>
            </Button>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
