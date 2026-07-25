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
      title: "Aerocity Cloud",
      badge: "PaaS BOT",
      icon: Cloud,
      desc: "A Telegram-controlled deployment platform. You send it a GitHub URL or a ZIP file, and it runs a 4-agent pipeline that scans the repo, checks for hardcoded secrets, writes a Dockerfile automatically, builds the container, and serves it live at a subdomain URL. Has a resource watchdog that monitors CPU and RAM of running containers.",
      features: ["4-Agent Pipeline", "Auto Dockerfile", "Security Audit", "Docker Deployment", "Resource Watchdog"],
      image: "/banner.jpg",
      github: "https://github.com/ankurmoran-aero/aerocitycloud",
      command: "# Submit repo URL via Telegram → pipeline runs automatically",
      simulatedLogs: [
        "[scout] Received repo URL. Cloning...",
        "[scout] Detected: Python 3.11 + FastAPI. Entry point: main.py",
        "[auditor] Scanning for hardcoded secrets and backdoors...",
        "[auditor] Clean. No tokens or injections found.",
        "[builder] Writing Dockerfile and start.sh...",
        "[builder] Port mapping: internal 8000 → external 443.",
        "[docker] Building container image... Done (42s).",
        "[watchdog] Container live. CPU: 3% | RAM: 61MB.",
        "[success] Deployed → https://node_9002.aerocity.cloud"
      ]
    },
    {
      title: "GitPushBot",
      badge: "GITHUB + TELEGRAM",
      icon: Github,
      desc: "Telegram bot for managing GitHub repos without a browser. Supports file push/pull, GPT-4o powered code analysis, AI-assisted bug fixing that commits the patch directly, and pull request creation — all via Telegram commands. Uses PyGithub with PAT auth and python-telegram-bot with ConversationHandler for multi-step flows.",
      features: ["File Push/Pull", "AI Code Analysis", "AI Bug Fixer", "PR Management", "PAT Auth"],
      image: "/banner.jpg",
      github: "https://github.com/ankurmoran-aero/GitPushBot",
      command: "/analyze → /fix → bot commits the patch to GitHub",
      simulatedLogs: [
        "[bot] /analyze received. Fetching repo files via PAT...",
        "[github] Loaded: ankur-portfolio (12 files, main branch).",
        "[ai] Sending code to GPT-4o for analysis...",
        "[ai] Found: unhandled promise rejection in api/route.ts:42.",
        "[bot] Generating fix patch...",
        "[github] Committing patch to branch: fix/api-error-handling.",
        "[github] Pull Request #7 opened. Review ready.",
        "[success] Fix committed. Awaiting merge."
      ]
    },
    {
      title: "Aerion-X",
      badge: "CLI AI AGENT",
      icon: Terminal,
      desc: "Terminal-based autonomous coding agent installable via pip. Uses a 3-agent framework internally: a Thinker that plans, a Coder that writes, and a shell executor that runs the code. Supports /shell to drop into an interactive sub-shell, auto-installs missing Python/Node packages, sandboxes generated code into a workspace directory, and has a rich terminal UI with syntax highlighting.",
      features: ["3-Agent Framework", "Interactive Shell", "Auto-Dependency Install", "Sandboxed Workspace", "Multi-Model"],
      image: "/banner.jpg",
      github: "https://github.com/ankurmoran-aero/aerion-x",
      command: "pip install git+https://github.com/ankurmoran-aero/aerion-x.git && aerion-x",
      simulatedLogs: [
        "[aerion-x v6.1.0] Initializing...",
        "[thinker] Goal: Build a REST API with auth middleware.",
        "[thinker] Plan: FastAPI + JWT + SQLite. 4 files needed.",
        "[coder] Writing: main.py, auth.py, models.py, db.py...",
        "[shell] Installing: fastapi uvicorn python-jose... Done.",
        "[shell] Running: uvicorn main:app --reload",
        "[shell] Server live at http://localhost:8000",
        "[success] Task complete. Workspace saved."
      ]
    },
    {
      title: "Daisy",
      badge: "TELEGRAM BOT",
      icon: MessageSquare,
      desc: "Telegram group management bot with AI chat, real-time web search, mini-games (Tic-Tac-Toe and others), and moderation tools. Manages user state per-group, monitors messages, and handles multiple concurrent group sessions.",
      features: ["Group Moderation", "AI Chat", "Web Search", "Mini-Games", "Multi-Group"],
      image: "/banner.jpg",
      command: "pm2 start daisy.py --name daisy",
      simulatedLogs: [
        "[daisy] Starting up. Loading user cache...",
        "[db] users.json loaded. 142 registered users.",
        "[tg] Monitoring 3 active groups.",
        "[mod] Spam detected in group @devs — message deleted.",
        "[search] /search 'Next.js 15 app router' → fetching results...",
        "[search] Top result returned in 1.2s.",
        "[game] Tic-Tac-Toe #91 started between @user1 and @user2.",
        "[success] All systems nominal. Listening..."
      ]
    },
    {
      title: "Minecraft AI Bot",
      badge: "GAME BOT",
      icon: Code,
      desc: "Bot that connects to Minecraft servers and interacts with real players. Handles pathfinding, block placement, chat responses, and basic survival logic. Built for testing server behavior and automated playtesting.",
      features: ["Server Connect", "Pathfinding", "Chat Logic", "Block Actions"],
      command: "node bot.js --host server.aerocity.dev --port 25565",
      simulatedLogs: [
        "[bot] Resolving: server.aerocity.dev:25565...",
        "[bot] Connected. Logged in as AerocityBot_.",
        "[server] AerocityBot_ joined the game.",
        "[path] Navigating to spawn: X:0 Y:64 Z:0",
        "[chat] @Ankur: 'bot go mine diamonds'",
        "[path] Calculated route to Y:12 (diamond layer). Moving...",
        "[action] Mining: diamond_ore x3 found.",
        "[success] Inventory updated. Awaiting next command."
      ]
    },
    {
      title: "Bypass Dumper",
      badge: "SECURITY TOOL",
      icon: ShieldAlert,
      desc: "Memory analysis tool for security research on Android game processes. Attaches via ptrace, parses ELF headers and section indices, and extracts memory pointers for audit. Built for understanding how memory is structured in compiled game binaries.",
      features: ["ptrace Attach", "ELF Parsing", "Memory Dump", "Audit Logs"],
      command: "bypass-dumper --pid 2011 --output dump_report.txt",
      simulatedLogs: [
        "[dumper] Attaching to PID 2011 via ptrace...",
        "[dumper] Attached successfully.",
        "[scan] Parsing ELF headers...",
        "[scan] Mapped 14 sections. Target: .rodata, .text",
        "[scan] Pattern match: libgame.so offset 0x7b4a123f",
        "[dump] Extracting memory range 0x7b4a123f → 0x7b4a1990...",
        "[success] 1.8KB dumped. Written to dump_report.txt."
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
            Projects
          </div>
          <h2 className="text-4xl md:text-8xl font-display font-bold tracking-tighter uppercase leading-none">AI <span className="text-primary/60">Lab</span></h2>
          <p className="text-muted-foreground font-code text-[8px] md:text-xs tracking-[0.4em] uppercase">SOFTWARE PROJECTS</p>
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
                              Terminal Preview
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
                            <p className="text-[9px] font-code text-primary tracking-[0.4em] uppercase">Click run to preview</p>
                            <p className="text-xs text-muted-foreground/60 font-light mt-1 max-w-xs">Terminal preview loaded. Select a project above to inspect sample CLI commands.</p>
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
                           View Details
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
            <span className="text-[10px] font-code text-primary tracking-[0.6em] uppercase">Next Steps</span>
            <div className="h-px flex-1 bg-gradient-to-l from-transparent to-primary/20" />
          </div>
          
          <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto justify-center">
            <Link href="/manifesto" className="w-full sm:w-auto group">
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Button size="lg" className="w-full sm:w-auto h-12 sm:h-16 px-6 sm:px-10 bg-amber-500/10 hover:bg-amber-500 text-white hover:text-black border border-amber-500/30 rounded-full transition-all flex items-center justify-between sm:justify-center gap-4 sm:gap-6 shadow-lg">
                  <div className="text-left">
                    <p className="text-[7px] md:text-[9px] font-code tracking-[0.4em] opacity-70 mb-0.5 uppercase">Section 04</p>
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
                    <p className="text-[7px] md:text-[9px] font-code tracking-[0.4em] opacity-70 mb-0.5 uppercase">Section 05</p>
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
