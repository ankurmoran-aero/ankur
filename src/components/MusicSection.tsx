"use client";

import React from 'react';
import Image from 'next/image';
import { GlowCard } from '@/components/ui/glow-card';
import { Music, Mic2, Star, Loader2, Flame, ChevronRight } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export function MusicSection() {
  const vocalImg = PlaceHolderImages.find(img => img.id === 'vocal-practice');

  return (
    <section className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-6xl mx-auto space-y-24">
        <div className="text-center space-y-6 animate-in fade-in slide-in-from-bottom-10 duration-1000">
          <div className="text-primary font-code text-xs tracking-[0.5em] uppercase">My Music Journey</div>
          <h2 className="text-5xl md:text-8xl font-display font-bold tracking-tighter uppercase flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8">
            Vocals
            <div className="flex gap-1 md:gap-1.5 items-end h-8 md:h-16 px-2 opacity-80">
              <span className="w-1 md:w-1.5 h-4 md:h-8 bg-primary rounded-full animate-pulse [animation-duration:1.2s]" />
              <span className="w-1 md:w-1.5 h-7 md:h-14 bg-primary rounded-full animate-pulse [animation-duration:0.8s]" />
              <span className="w-1 md:w-1.5 h-5 md:h-10 bg-primary/80 rounded-full animate-pulse [animation-duration:1.4s]" />
              <span className="w-1 md:w-1.5 h-8 md:h-16 bg-primary rounded-full animate-pulse [animation-duration:1.0s]" />
              <span className="w-1 md:w-1.5 h-4 md:h-7 bg-primary/70 rounded-full animate-pulse [animation-duration:0.9s]" />
            </div>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <GlowCard className="lg:col-span-2 border-rose-500/20 bg-gradient-to-br from-rose-500/10 via-orange-500/5 to-transparent p-8 md:p-12 space-y-8 md:space-y-12 relative overflow-hidden group">
            <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 opacity-[0.03] pointer-events-none group-hover:opacity-[0.06] transition-opacity hidden md:block">
              <Mic2 className="w-96 h-96 text-rose-400" />
            </div>
            
            <div className="flex items-center gap-6 relative z-10">
              <div className="w-20 h-20 bg-rose-500/10 border border-rose-500/20 rounded-2xl flex items-center justify-center">
                <Loader2 className="w-10 h-10 text-rose-400 animate-spin" />
              </div>
              <div className="space-y-1">
                <h4 className="text-4xl font-headline font-bold uppercase">Practice Log</h4>
                <p className="text-primary/60 font-code text-xs tracking-widest uppercase">Ongoing Improvement</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-12 relative z-10">
              <div className="space-y-8">
                <p className="text-xl text-muted-foreground leading-relaxed font-light italic border-l-2 border-rose-500/30 pl-8">
                  "I have been practicing my vocals consistently for 6+ months. My focus is not only limited to Hindi, English, and Assamese, but extends to Tamil and a little bit of an American lilt as well. It is a life-long journey to get better and express myself through sound."
                </p>
                <div className="flex gap-12">
                  <div className="space-y-1">
                    <p className="text-4xl font-display font-bold text-rose-400">6M+</p>
                    <p className="text-[10px] font-code uppercase tracking-widest text-rose-400/60">Practice Time</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-4xl font-display font-bold text-orange-400">∞</p>
                    <p className="text-[10px] font-code uppercase tracking-widest text-orange-400/60">My Goal</p>
                  </div>
                </div>
              </div>
              
              <div className="relative h-64 rounded-2xl overflow-hidden border border-white/5 group">
                 <Image 
                  src={vocalImg?.imageUrl || ''} 
                  alt="Vocal Practice" 
                  fill 
                  className="object-cover group-hover:scale-110 transition-transform duration-1000"
                  data-ai-hint="microphone music"
                 />
                 <div className="absolute inset-0 bg-primary/10" />
                 <div className="absolute bottom-4 left-4 right-4 bg-black/80 p-3 md:p-4 rounded-xl border border-white/5 flex justify-between items-center">
                    <span className="text-[10px] font-code text-primary uppercase tracking-[0.2em]">Practicing now...</span>
                    <div className="flex gap-1 items-end h-4">
                      <div className="w-1 h-2 bg-primary animate-pulse" />
                      <div className="w-1 h-4 bg-primary animate-pulse delay-75" />
                      <div className="w-1 h-3 bg-primary animate-pulse delay-150" />
                    </div>
                 </div>
              </div>
            </div>
          </GlowCard>

          <GlowCard className="bg-gradient-to-bl from-amber-500/10 via-yellow-500/5 to-transparent border-amber-500/20 p-8 md:p-12 space-y-8 flex flex-col relative overflow-hidden group">
            <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 opacity-[0.03] pointer-events-none group-hover:opacity-[0.06] transition-opacity hidden md:block">
              <Star className="w-96 h-96 text-amber-400" />
            </div>
            <h4 className="text-2xl font-headline font-bold uppercase flex items-center gap-4 tracking-tight border-b border-amber-500/20 pb-6 relative z-10 text-white">
              <Star className="w-6 h-6 text-amber-400 fill-amber-400" />
              Repertoire
            </h4>
            <div className="space-y-4 flex-1 overflow-y-auto custom-scrollbar pr-4 relative z-10">
              {['Hindi', 'English', 'Assamese', 'Tamil', 'American Lilt'].map((style, i) => (
                <div key={i} className="flex items-center gap-4 p-4 rounded-xl bg-amber-500/5 border border-amber-500/10 hover:border-amber-500/30 hover:bg-amber-500/10 transition-all group/item">
                  <div className="w-14 h-14 rounded-lg bg-amber-500/10 flex items-center justify-center border border-amber-500/20 shrink-0">
                    <Music className="w-6 h-6 text-amber-400 group-hover/item:scale-110 transition-transform" />
                  </div>
                  <div className="min-w-0">
                    <h5 className="font-bold text-sm font-headline tracking-tight text-white">{style}</h5>
                    <p className="text-[10px] text-amber-400/60 font-code uppercase mt-1">Vocal Style</p>
                  </div>
                </div>
              ))}
            </div>
          </GlowCard>
        </div>

        <div className="pt-24 flex flex-col items-center space-y-12">
          <div className="w-full flex items-center gap-8">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent to-primary/20" />
            <span className="text-[10px] font-code text-primary tracking-[0.6em] uppercase">My Vision</span>
            <div className="h-px flex-1 bg-gradient-to-l from-transparent to-primary/20" />
          </div>
          
          <Link href="/manifesto" className="group">
            <Button size="lg" className="h-14 md:h-24 px-6 md:px-16 glass-card bg-primary/5 hover:bg-primary hover:text-background border-primary/20 rounded-full transition-all duration-700 flex items-center gap-4 md:gap-8 group">
              <div className="text-left">
                <p className="text-[7px] md:text-[9px] font-code tracking-[0.4em] opacity-60 mb-1 uppercase">Node 04</p>
                <p className="text-lg md:text-4xl font-display font-bold tracking-tighter uppercase">Manifesto</p>
              </div>
              <div className="w-8 h-8 md:w-14 md:h-14 bg-primary/10 rounded-full flex items-center justify-center transition-all group-hover:bg-background group-hover:text-primary">
                <Flame className="w-4 h-4 md:w-6 md:h-6 group-hover:rotate-12 transition-transform" />
              </div>
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
