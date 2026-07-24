"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { GlowCard } from '@/components/ui/glow-card';
import { Button } from '@/components/ui/button';
import { 
  Github, 
  Instagram, 
  Mail, 
  Send, 
  ArrowRight,
  ShieldCheck,
  Zap,
  Phone,
  Globe
} from 'lucide-react';
import Link from 'next/link';

export default function ConnectPage() {
  const contactMethods = [
    {
      name: "Aerocity AI TG",
      value: "@AerocityAI",
      href: "https://t.me/AerocityAI",
      icon: Zap,
      color: "from-primary/20 to-primary/40",
      desc: "Official Aerocity AI ecosystem updates and deployment logs."
    },
    {
      name: "Portfolio Channel",
      value: "@ankurmigga",
      href: "https://t.me/ankurmigga",
      icon: Globe,
      color: "from-blue-500/20 to-sky-500/20",
      desc: "Personal builds, dev updates, and early access projects."
    },
    {
      name: "Personal Telegram",
      value: "@ankurslys",
      href: "https://t.me/ankurslys",
      icon: Send,
      color: "from-cyan-500/20 to-blue-500/20",
      desc: "Direct messaging for collaboration or inquiries."
    },
    {
      name: "WhatsApp",
      value: "+91 9387116776",
      href: "https://wa.me/919387116776",
      icon: Phone,
      color: "from-green-500/20 to-emerald-500/20",
      desc: "Primary communication node for direct technical contact."
    },
    {
      name: "GitHub",
      value: "@ankurmoran-aero",
      href: "https://github.com/ankurmoran-aero",
      icon: Github,
      color: "from-gray-500/20 to-gray-700/20",
      desc: "Check my latest AI repositories and contributions."
    },
    {
      name: "Instagram",
      value: "@ankrdgaf",
      href: "https://instagram.com/ankrdgaf",
      icon: Instagram,
      color: "from-pink-500/20 to-purple-500/20",
      desc: "Development updates and mobile-first AI engineering."
    },
    {
      name: "Email",
      value: "ankurmoran96@gmail.com",
      href: "mailto:ankurmoran96@gmail.com",
      icon: Mail,
      color: "from-white/5 to-white/10",
      desc: "Inquiries and technical networking."
    }
  ];

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <div className="max-w-6xl mx-auto py-12 md:py-24 px-4 md:px-6 space-y-12 md:space-y-24 overflow-x-hidden">
      <motion.div 
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        className="text-center space-y-4 md:space-y-6"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary text-[8px] md:text-[10px] font-code uppercase tracking-[0.4em]">
          <ShieldCheck className="w-3 h-3 md:w-4 md:h-4" />
          Contact Links
        </div>
        <h1 className="text-3xl md:text-8xl font-display font-bold tracking-tighter uppercase leading-none text-white">
          Connect <br /><span className="text-primary/60">With Me.</span>
        </h1>
        <p className="text-muted-foreground font-light text-xs md:text-lg max-w-2xl mx-auto italic leading-relaxed">
          Reach out via any of the channels below to collaborate.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-6">
        {contactMethods.map((method, idx) => (
          <motion.div
            key={idx}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              hidden: { opacity: 0, scale: 0.95 },
              visible: { 
                opacity: 1, 
                scale: 1, 
                transition: { delay: idx * 0.05, duration: 0.4 } 
              }
            }}
          >
            <a href={method.href} target="_blank" rel="noopener noreferrer" className="block h-full group">
              <GlowCard className={}>
                <div className="flex justify-between items-start">
                  <div className="w-10 h-10 md:w-12 md:h-12 bg-black/40 border border-white/10 rounded-xl flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                    <method.icon className="w-5 h-5 md:w-6 md:h-6" />
                  </div>
                  <ArrowRight className="w-4 h-4 md:w-5 md:h-5 text-white/20 group-hover:text-primary group-hover:translate-x-1 transition-all" />
                </div>
                <div className="space-y-1 md:space-y-2">
                  <h3 className="text-[8px] md:text-[10px] font-code text-primary uppercase tracking-[0.3em] font-bold">{method.name}</h3>
                  <p className="text-sm md:text-xl font-display font-bold tracking-tight truncate text-white">{method.value}</p>
                  <p className="text-[10px] md:text-sm text-muted-foreground font-light leading-relaxed">
                    {method.desc}
                  </p>
                </div>
              </GlowCard>
            </a>
          </motion.div>
        ))}
      </div>

      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
        className="pt-8 md:pt-16 flex flex-col items-center space-y-8"
      >
        <Link href="/" className="group">
          <Button size="lg" className="h-12 md:h-16 px-6 md:px-10 bg-primary/10 hover:bg-primary text-white border border-primary/30 rounded-full transition-all flex items-center gap-4">
            <span className="text-sm md:text-lg font-display font-bold uppercase tracking-tight">Return to Home</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </Link>
      </motion.div>
    </div>
  );
}
