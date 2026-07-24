"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { GlowCard } from '@/components/ui/glow-card';
import { Zap, Briefcase, TrendingUp, ShieldCheck, MessageSquare, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function ManifestoPage() {
  const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <div className="max-w-5xl mx-auto py-10 md:py-20 px-4 md:px-6 space-y-10 md:space-y-20 overflow-x-hidden">
      <motion.div 
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        className="text-center space-y-3 md:space-y-4"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary text-[8px] md:text-[10px] font-code uppercase tracking-[0.3em]">
          <ShieldCheck className="w-3 h-3 md:w-4 md:h-4" />
          Roadmap & Strategy
        </div>
        <h1 className="text-4xl md:text-7xl font-display font-bold tracking-tighter uppercase text-white">
          Manifesto
        </h1>
        <p className="text-muted-foreground text-xs md:text-base max-w-xl mx-auto font-light">
          A focused plan centered on building software experience and qualifying for AI research programs.
        </p>
      </motion.div>

      <div className="space-y-8 md:space-y-12">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
        >
          <GlowCard className="bg-gradient-to-br from-indigo-500/10 via-purple-500/5 to-transparent border-indigo-500/20 p-5 sm:p-8 md:p-12 space-y-6 relative overflow-hidden">
            <div className="flex items-center gap-4 md:gap-6 relative z-10">
              <div className="p-3 md:p-4 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
                <Zap className="w-6 h-6 md:w-8 md:h-8" />
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl md:text-3xl font-display font-bold uppercase text-white tracking-tight">Building Practical Experience</h3>
                <p className="text-xs md:text-sm text-indigo-400/80 font-code uppercase tracking-wider mt-1">1 Year of Active Development</p>
              </div>
            </div>
            <div className="space-y-4 text-muted-foreground leading-relaxed text-sm sm:text-base md:text-lg font-light">
              <p>
                I started building software tools at age 15 and currently have <strong>1 year of active development experience</strong>. 
              </p>
              <p>
                By age 18 (after finishing 12th Arts), I will have <strong>3 full years of hands-on experience</strong> shipping software projects. By age 25, that accumulates to <strong>10+ years</strong> of production engineering experience. Accumulating years of actual shipped code directly increases practical capability and employment opportunities.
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
          <GlowCard className="bg-gradient-to-br from-emerald-500/10 via-teal-500/5 to-transparent border-emerald-500/20 p-5 sm:p-8 md:p-12 space-y-6 md:space-y-8 relative overflow-hidden">
            <div className="flex items-center gap-4 md:gap-6 relative z-10">
              <div className="p-3 md:p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                <Briefcase className="w-6 h-6 md:w-8 md:h-8" />
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl md:text-3xl font-display font-bold uppercase tracking-tight text-white">Arts Stream & AI Residencies</h3>
                <p className="text-xs md:text-sm text-emerald-400/80 font-code uppercase tracking-wider mt-1">Non-Traditional Technical Track</p>
              </div>
            </div>
            <div className="grid lg:grid-cols-2 gap-6 md:gap-8 items-stretch">
              <div className="space-y-4 text-sm sm:text-base md:text-lg leading-relaxed font-light text-muted-foreground">
                <p>
                  My educational plan is taking <strong>Arts in High School (Class 11 & 12)</strong> while building open-source AI software to prepare for residency selection.
                </p>
                <p>
                  Current technology hiring is shifting away from degree-only requirements toward <strong>outlier potential, early builders, and raw shipped work</strong>. The proof is in official industry programs designed specifically to evaluate candidates on practical building capability rather than traditional credentials.
                </p>
                <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 italic text-xs sm:text-sm">
                  "I am choosing this route. It is risky, but it will be worth it."
                </div>
              </div>

              <div className="bg-black/40 p-5 md:p-6 rounded-2xl border border-emerald-500/20 space-y-4 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-3 text-emerald-400 font-bold text-xs uppercase tracking-wider">
                    <TrendingUp className="w-4 h-4" />
                    Official Program Listings
                  </div>
                  <ul className="space-y-3 text-xs md:text-sm text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
                      <div>
                        <strong className="text-white">OpenAI Residency:</strong> 6-month research & engineering program for self-taught talent.
                      </div>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
                      <div>
                        <strong className="text-white">Claude Corps:</strong> Early builder program evaluating hands-on AI implementation.
                      </div>
                    </li>
                  </ul>
                </div>

                <div className="pt-4 border-t border-white/5 flex flex-col sm:flex-row gap-3 text-[10px] md:text-xs font-code text-primary">
                  <a href="https://openai.com/residency/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:underline bg-white/5 px-3 py-2 rounded-lg border border-white/10">
                    OpenAI Residency Page <ExternalLink className="w-3 h-3" />
                  </a>
                  <a href="https://job-boards.greenhouse.io/claudecorps/jobs/4250200009" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:underline bg-white/5 px-3 py-2 rounded-lg border border-white/10">
                    Claude Corps Listing <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>
          </GlowCard>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
          className="py-4 md:py-8 text-center"
        >
          <p className="text-lg sm:text-2xl md:text-4xl font-display font-bold text-primary italic px-2 leading-snug tracking-tighter">
            "Practical capability comes from shipping real software."
          </p>
        </motion.div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="pt-4 flex flex-col items-center space-y-6"
        >
          <Link href="/connect" className="w-full sm:w-auto group flex justify-center">
            <Button size="lg" className="w-full sm:w-auto h-12 sm:h-16 px-6 sm:px-12 bg-primary/10 hover:bg-primary text-white hover:text-black border border-primary/30 rounded-full transition-all duration-300 flex items-center justify-between sm:justify-center gap-4 md:gap-8">
              <div className="text-left">
                <p className="text-[7px] md:text-[9px] font-code tracking-[0.3em] opacity-70 mb-0.5 uppercase">Section 05</p>
                <p className="text-base sm:text-xl md:text-2xl font-display font-bold tracking-tighter uppercase">Connect</p>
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
