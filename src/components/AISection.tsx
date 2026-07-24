"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { GlowCard } from '@/components/ui/glow-card';
import { Badge } from '@/components/ui/badge';
import { 
  Terminal, 
  Sparkles, 
  ListChecks, 
  ShieldAlert,
  Bot,
  MessageSquare,
  Github,
  Cloud,
  ExternalLink,
  Code,
  Play,
  RefreshCw,
  Cpu,
  CornerDownRight,
  Flame,
  X
} from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface Project {
  title: string;
  badge: string;
  icon: React.ComponentType<any>;
  desc: string;
  features: string[];
  image?: string;
  github?: string;
  command: string;
  simulatedLogs: string[];
}

export function AISection() {
  const [activeTerminalIdx, setActiveTerminalIdx] = useState<number | null>(null);
  const [terminalTrigger, setTerminalTrigger] = useState(0);
  const [terminalLogs, setTerminalLogs] = useState<string[]>([]);
  const [isTyping, setIsTyping] = useState(false);

  const projects: Project[] = [
    {
      title: "Aerocity Cloud PaaS",
      badge: "CLOUD ORCHESTRATOR",
      icon: Cloud,
      desc: "Multi-agent layer orchestration using LLMs to manage Docker environments and perform deep security malware audits.",
      features: ["Multi-Agent Ops", "Docker Automation", "Malware Analysis", "Security Auditing"],
      image: "/banner.jpg",
      github: "https://github.com/ankurmoran-aero/aerocitycloud",
      command: "aerocity-cloud --deploy",
      simulatedLogs: [
        "[system] Handshaking with Docker daemon...",
        "[system] Watchdog active. CPU: 21% | RAM: 42%.",
        "[ai] Scanning code workspace runtime...",
        "[ai] Detected environment: Next.js + Node.js v20.",
        "[sandbox] Creating secure container wrapper...",
        "[sandbox] Network and volume constraints configured.",
        "[malware] Running static audit... 0 vulnerabilities.",
        "[success] Aerocity deployment live: https://node_9002.aerocity.dev"
      ]
    },
    {
      title: "Aerocity GitHub Manager",
      badge: "SELF-HEALING AI",
      icon: Github,
      desc: "Autonomous repository architect that uses LLMs to analyze code via PAT token and automatically self-heals bugs.",
      features: ["PAT Authentication", "Auto-Fixing Bugs", "Neural Analysis", "Self-Healing Code"],
      image: "/banner.jpg",
      github: "https://github.com/ankurmoran-aero/GitPushBot",
      command: "gitpushbot --sync",
      simulatedLogs: [
        "[bot] Fetching Telegram state queue...",
        "[bot] Authenticating via Personal Access Token...",
        "[github] Repo 'ankur-portfolio' matches query.",
        "[ai] Initiating semantic analysis on main branch...",
        "[ai] Flagged 1 logic vulnerability in routing flow.",
        "[patch] Self-healing logic generating repair pull request...",
        "[success] Merged patch branch. Issue closed with 100% test pass."
      ]
    },
    {
      title: "Aerocity CLI",
      badge: "AUTONOMOUS CODING AGENT",
      icon: Terminal,
      desc: "A mobile-first autonomous agent built for Termux that handles logic and file operations directly via CLI.",
      features: ["Writes Code", "Fixes Errors", "Plans Tasks", "Mobile Linux"],
      image: "/banner.jpg",
      github: "https://github.com/ankurmoran-aero/aerocity",
      command: "aerocity --agent --goal 'add validation'",
      simulatedLogs: [
        "[cli] Spawning local Termux agent cycle...",
        "[cli] Detected environment: Android/arm64 Linux.",
        "[agent] Goal received: Implement validation_tool.py",
        "[agent] Writing file: tools/validation_tool.py... [DONE]",
        "[compiler] Executing Python test suite...",
        "[compiler] 12 unit tests run, 0 failures, 100% coverage.",
        "[success] Task checklist achieved. Session saved successfully."
      ]
    },
    {
      title: "Anikah (AI Chatbot)",
      badge: "GEN Z AI",
      icon: Bot,
      desc: "Humorous Gen Z chatbot with real-time web search capabilities for deeply relevant and funny interactions.",
      features: ["Humor Mode", "Web Search", "Gen Z Slang", "Context Awareness"],
      image: "/banner.jpg",
      github: "https://github.com/ankurmoran-aero/Anikah",
      command: "anikah --chat 'why oppo?'",
      simulatedLogs: [
        "[anikah] Synthesis node activated.",
        "[search] Query: 'Oppo A3 5G coding feats'...",
        "[anikah] USER: 'why oppo?'",
        "[anikah] BOT: 'Bro, because if you can engineer a complete Docker-based PaaS and multi-agent pipeline on a low-end Oppo A3 5G, you can do anything. It is called hard mode, no cap. Laptop developers have it too easy. 💀🔥'"
      ]
    },
    {
      title: "Daisy (AI TG Manager)",
      badge: "NEURAL MANAGER",
      icon: MessageSquare,
      desc: "Advanced Telegram manager featuring real-time web search, mini-games, and group management with neural logic.",
      features: ["Real-time Search", "Mini Games", "Group Management", "Neural Chat"],
      image: "/banner.jpg",
      command: "daisy --monitor-group 'System Core'",
      simulatedLogs: [
        "[daisy] Activating group watcher daemon...",
        "[db] Cache reload: users.json loaded (142 nodes).",
        "[tg] Joined event queue for 'System Core'.",
        "[monitor] Scanning messages for spam vectors... [SAFE]",
        "[tg] Executed mini-game handler: Tic-Tac-Toe #90",
        "[success] Operational stability 100%. Listening..."
      ]
    },
    {
      title: "Minecraft AI Player",
      badge: "INTELLIGENT ENTITY",
      icon: Code,
      desc: "Intelligent bot that joins servers and interacts with real players using human-like behaviors and chat logic.",
      features: ["Real Chat", "Server Access", "Smart Behavior"],
      command: "minecraft-bot --join server.aerocity.dev",
      simulatedLogs: [
        "[bot] Resolving DNS for server.aerocity.dev...",
        "[bot] Handshaking... Connected. Handled ping.",
        "[server] AerocityBot_ joined the game.",
        "[chat] Player 'Ankur': 'bot, what is your purpose?'",
        "[chat] Bot: 'I am here to harvest blocks and build structures, human.'",
        "[path] Calculated path to coordinate: X: 120, Y: 64, Z: -42 [Done]"
      ]
    },
    {
      title: "Bypass Dumper",
      badge: "SECURITY RESEARCH",
      icon: ShieldAlert,
      desc: "Technical auditing tool designed for memory analysis and deep security research for mobile games.",
      features: ["Memory Scanning", "Security Audit", "Deep Analysis"],
      command: "bypass-dumper --dump --pid 2011",
      simulatedLogs: [
        "[dumper] Scanning Virtual Memory space...",
        "[dumper] Ptrace attached to PID 2011 successfully.",
        "[scan] Parsing ELF headers & section indices...",
        "[scan] Pattern match found for target libgame.so offset.",
        "[success] Memory pointers dumped: 0x7b4a123f -> 0x7b4a1990",
        "[system] Audit logs written to dump_report.txt."
      ]
    }
  ];

  const handleRunTerminal = (idx: number) => {
    setActiveTerminalIdx(idx);
    setTerminalLogs([]);
    setIsTyping(true);
    setTerminalTrigger(prev => prev + 1);
  };

  useEffect(() => {
    if (activeTerminalIdx === null) return;

    let logLines = projects[activeTerminalIdx].simulatedLogs;
    let currentLine = 0;
    setTerminalLogs([`$ ${projects[activeTerminalIdx].command}`]);

    const interval = setInterval(() => {
      if (currentLine < logLines.length) {
        setTerminalLogs(prev => [...prev, logLines[currentLine]]);
        currentLine++;
      } else {
        setIsTyping(false);
        clearInterval(interval);
      }
    }, 450);

    return () => clearInterval(interval);
  }, [activeTerminalIdx, terminalTrigger]);

  const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } }
  };

  return (
    <section className="py-12 md:py-24 px-4 md:px-6 relative overflow-hidden">
      <div className="max-w-6xl mx-auto space-y-12 md:space-y-32 relative z-10">
        <motion.div 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true }} 
          variants={fadeUp}
          className="text-center space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary text-[10px] font-code uppercase tracking-[0.4em]">
            <Sparkles className="w-3 h-3" />
            Aerocity AI Ecosystem
          </div>
          <h2 className="text-4xl md:text-8xl font-display font-bold tracking-tighter uppercase leading-none">AI <span className="text-primary/60">Lab</span></h2>
          <p className="text-muted-foreground font-code text-[8px] md:text-xs tracking-[0.4em] uppercase">V4.6_TACTICAL_DEPLOYMENT</p>
        </motion.div>

        <div className="space-y-12 md:space-y-32">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial="hidden" 
              whileInView="visible" 
              viewport={{ once: true, amount: 0.1 }} 
              variants={fadeUp}
            >
              <GlowCard className="overflow-hidden border-white/5 bg-white/[0.02] flex flex-col lg:flex-row min-h-[300px] md:min-h-[500px] group transition-all duration-500">
                
                {/* ── Left Half: Image or Interactive Terminal Simulator ── */}
                <div className="lg:w-1/2 relative overflow-hidden bg-black/80 h-[250px] lg:h-auto min-h-[250px] border-b lg:border-b-0 lg:border-r border-white/5 flex flex-col">
                  <AnimatePresence mode="wait">
                    {activeTerminalIdx === idx ? (
                      // Terminal View
                      <motion.div
                        key="terminal"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex-1 p-4 md:p-6 font-code text-[11px] md:text-xs text-white leading-relaxed overflow-y-auto flex flex-col justify-between bg-[#08080C] min-h-full"
                      >
                        <div className="space-y-2 select-text">
                          <div className="flex justify-between items-center border-b border-white/5 pb-2 mb-3 text-muted-foreground text-[10px]">
                            <span className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-primary">
                              <span className="w-2 h-2 rounded-full bg-primary animate-pulse inline-block" />
                              Simulated Node Console
                            </span>
                            <div className="flex items-center gap-2">
                              <button 
                                onClick={() => handleRunTerminal(idx)}
                                className="hover:text-white flex items-center gap-1 bg-white/5 px-2 py-0.5 rounded border border-white/10 transition-colors"
                              >
                                <RefreshCw className={cn("w-3 h-3", isTyping && "animate-spin")} />
                                Re-run
                              </button>
                              <button 
                                onClick={() => setActiveTerminalIdx(null)}
                                className="hover:text-primary flex items-center gap-1 bg-white/5 px-1.5 py-0.5 rounded border border-white/10 transition-colors text-muted-foreground"
                                title="Close Console"
                              >
                                <X className="w-3 h-3" />
                              </button>
                            </div>
                          </div>
                          {terminalLogs.map((log, lIdx) => (
                            <motion.div
                              key={lIdx}
                              initial={{ opacity: 0, x: -5 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ duration: 0.2 }}
                              className={cn(
                                "flex items-start gap-2",
                                log.startsWith("$") ? "text-primary font-bold" :
                                log.includes("[success]") ? "text-green-400 font-semibold" :
                                log.includes("[ai]") ? "text-cyan-400" :
                                log.includes("[system]") ? "text-amber-400" :
                                log.includes("[sandbox]") ? "text-purple-400" : "text-gray-300"
                              )}
                            >
                              {log.startsWith("$") ? (
                                <Cpu className="w-3.5 h-3.5 mt-0.5 text-primary shrink-0" />
                              ) : (
                                <CornerDownRight className="w-3 h-3 mt-1 text-muted-foreground shrink-0" />
                              )}
                              <span className="break-all">{log}</span>
                            </motion.div>
                          ))}
                        </div>
                        {isTyping && (
                          <div className="flex items-center gap-1.5 text-primary mt-2">
                            <span className="h-1.5 w-1.5 bg-primary rounded-full animate-bounce [animation-delay:0.1s]" />
                            <span className="h-1.5 w-1.5 bg-primary rounded-full animate-bounce [animation-delay:0.2s]" />
                            <span className="h-1.5 w-1.5 bg-primary rounded-full animate-bounce [animation-delay:0.3s]" />
                          </div>
                        )}
                      </motion.div>
                    ) : (
                      // Graphic/Image View
                      <motion.div
                        key="image"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 flex flex-col justify-center items-center p-8 bg-black/40 group-hover:bg-black/60 transition-colors"
                      >
                        {project.image ? (
                          <Image 
                            src={project.image} 
                            alt={project.title} 
                            fill 
                            className="object-cover opacity-15 grayscale group-hover:scale-105 group-hover:grayscale-0 group-hover:opacity-30 transition-all duration-700 pointer-events-none"
                          />
                        ) : null}
                        <div className="relative z-10 flex flex-col items-center text-center space-y-4">
                          <div className="w-16 h-16 md:w-24 md:h-24 bg-primary/10 border border-primary/20 rounded-2xl flex items-center justify-center text-primary group-hover:scale-110 group-hover:border-primary/50 transition-all duration-500 shadow-[0_0_20px_rgba(255,59,59,0.05)]">
                            <project.icon className="w-8 h-8 md:w-12 md:h-12" />
                          </div>
                          <div>
                            <p className="text-[9px] font-code text-primary tracking-[0.4em] uppercase">Status: Inactive</p>
                            <p className="text-xs text-muted-foreground/60 font-light mt-1 max-w-xs">Console engine compiled. Run simulator to test virtual orchestration.</p>
                          </div>
                          <Button
                            onClick={() => handleRunTerminal(idx)}
                            size="sm"
                            className="h-9 px-4 bg-primary/10 hover:bg-primary border border-primary/35 text-primary hover:text-background font-code text-[9px] uppercase tracking-wider rounded-xl transition-all flex items-center gap-1.5 group-hover:shadow-[0_0_15px_rgba(255,59,59,0.3)]"
                          >
                            <Play className="w-3 h-3 fill-current" />
                            Run Simulator
                          </Button>
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#0E0E12]/80 lg:to-[#0E0E12]/95 pointer-events-none" />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* ── Right Half: Content Info ── */}
                <div className="lg:w-1/2 p-6 md:p-12 flex flex-col justify-center space-y-6 md:space-y-8">
                  <div className="space-y-3 md:space-y-6">
                    <div className="flex justify-between items-start">
                      <Badge className="bg-primary text-background font-code font-bold rounded-none px-2 text-[8px] md:text-[10px] tracking-widest">{project.badge}</Badge>
                      {project.github && (
                        <a href={project.github} target="_blank" rel="noopener noreferrer">
                          <Button variant="ghost" size="icon" className="w-8 h-8 rounded-full border border-white/10 bg-white/5 text-primary hover:bg-primary hover:text-background transition-all">
                            <Github className="w-4 h-4" />
                          </Button>
                        </a>
                      )}
                    </div>
                    <h3 className="text-xl md:text-4xl font-headline font-bold flex items-center gap-3 md:gap-4 leading-none uppercase tracking-tight">
                      <project.icon className="w-5 md:w-8 h-5 md:h-8 text-primary" />
                      {project.title}
                    </h3>
                    <p className="text-sm md:text-base text-muted-foreground font-light leading-relaxed italic border-l-2 border-primary/20 pl-4 md:pl-6">
                      {project.desc}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-3 md:gap-4">
                    {project.features.map((feature, fIdx) => (
                      <div key={fIdx} className="flex items-center gap-2 text-[8px] md:text-[10px] font-bold text-primary font-code uppercase tracking-wider">
                        <ListChecks className="w-3.5 h-3.5 text-primary/70 shrink-0" />
                        {feature}
                      </div>
                    ))}
                  </div>

                  <div className="pt-2 flex flex-wrap gap-3">
                    {project.github && (
                       <a href={project.github} target="_blank" rel="noopener noreferrer">
                         <Button variant="outline" className="h-10 px-5 border-white/10 bg-white/5 hover:border-primary/40 hover:bg-primary/5 text-foreground hover:text-primary font-code text-[9px] uppercase tracking-widest transition-all flex items-center gap-2 rounded-xl">
                           <ExternalLink className="w-3.5 h-3.5" />
                           Inspect Node
                         </Button>
                       </a>
                    )}
                    <Button 
                      onClick={() => handleRunTerminal(idx)}
                      variant="outline" 
                      className="h-10 px-5 border-primary/20 bg-primary/5 text-primary font-code text-[9px] uppercase tracking-widest hover:bg-primary hover:text-background transition-all flex items-center gap-2 rounded-xl"
                    >
                      <Terminal className="w-3.5 h-3.5" />
                      Open Console
                    </Button>
                  </div>
                </div>

              </GlowCard>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true }} 
          variants={fadeUp}
          className="pt-12 flex flex-col items-center gap-6"
        >
          <div className="w-full flex items-center gap-8">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent to-primary/20" />
            <span className="text-[10px] font-code text-primary tracking-[0.6em] uppercase">Connect Node</span>
            <div className="h-px flex-1 bg-gradient-to-l from-transparent to-primary/20" />
          </div>
          
          <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto justify-center">
            <Link href="/manifesto" className="w-full sm:w-auto group">
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Button size="lg" className="w-full sm:w-auto h-12 sm:h-16 px-6 sm:px-10 bg-amber-500/10 hover:bg-amber-500 text-white hover:text-black border border-amber-500/30 rounded-full transition-all flex items-center justify-between sm:justify-center gap-4 sm:gap-6 shadow-lg">
                  <div className="text-left">
                    <p className="text-[7px] md:text-[9px] font-code tracking-[0.4em] opacity-70 mb-0.5 uppercase">Node 04</p>
                    <p className="text-base sm:text-xl font-display font-bold tracking-tighter uppercase leading-none">Manifesto</p>
                  </div>
                  <div className="w-8 h-8 sm:w-10 sm:h-10 bg-amber-500/20 rounded-full flex items-center justify-center transition-all group-hover:bg-black group-hover:text-amber-400">
                    <Flame className="w-4 h-4 sm:w-5 sm:h-5 group-hover:rotate-12 transition-transform" />
                  </div>
                </Button>
              </motion.div>
            </Link>

            <Link href="/connect" className="w-full sm:w-auto group">
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Button size="lg" className="w-full sm:w-auto h-12 sm:h-16 px-6 sm:px-10 bg-primary/10 hover:bg-primary text-white hover:text-black border border-primary/30 rounded-full transition-all flex items-center justify-between sm:justify-center gap-4 sm:gap-6 shadow-lg">
                  <div className="text-left">
                    <p className="text-[7px] md:text-[9px] font-code tracking-[0.4em] opacity-70 mb-0.5 uppercase">Node 05</p>
                    <p className="text-base sm:text-xl font-display font-bold tracking-tighter uppercase leading-none">Connect</p>
                  </div>
                  <div className="w-8 h-8 sm:w-10 sm:h-10 bg-primary/20 rounded-full flex items-center justify-center transition-all group-hover:bg-black group-hover:text-primary">
                    <MessageSquare className="w-4 h-4 sm:w-5 sm:h-5 group-hover:rotate-12 transition-transform" />
                  </div>
                </Button>
              </motion.div>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
