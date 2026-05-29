"use client";

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, X, Send, Loader2, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ankurInteractivePortfolioChatbot } from '@/ai/flows/ankur-interactive-portfolio-chatbot';
import { cn } from '@/lib/utils';

// ─── Lightweight markdown renderer (no external deps) ──────
function MarkdownMessage({ text }: { text: string }) {
  const lines = text.split('\n');

  const renderInline = (str: string): React.ReactNode => {
    // Bold: **text** or __text__
    // Inline code: `code`
    // Split on those patterns
    const parts = str.split(/(\*\*[^*]+\*\*|__[^_]+__|`[^`]+`)/g);
    return parts.map((part, i) => {
      if (/^\*\*(.+)\*\*$/.test(part) || /^__(.+)__$/.test(part)) {
        const inner = part.replace(/^\*\*|\*\*$|^__|__$/g, '');
        return <strong key={i} className="font-bold text-white">{inner}</strong>;
      }
      if (/^`(.+)`$/.test(part)) {
        return (
          <code key={i} className="bg-white/10 text-primary px-1 py-0.5 rounded text-[10px] font-mono">
            {part.slice(1, -1)}
          </code>
        );
      }
      return <span key={i}>{part}</span>;
    });
  };

  const elements: React.ReactNode[] = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];

    // Code block
    if (line.trim().startsWith('```')) {
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i]);
        i++;
      }
      elements.push(
        <pre key={i} className="bg-black/40 border border-white/10 rounded-lg p-2 my-1.5 overflow-x-auto">
          <code className="text-[10px] font-mono text-green-400 whitespace-pre">
            {codeLines.join('\n')}
          </code>
        </pre>
      );
      i++;
      continue;
    }

    // Heading: # ## ###
    const headingMatch = line.match(/^(#{1,3})\s+(.+)/);
    if (headingMatch) {
      const level = headingMatch[1].length;
      const content = headingMatch[2];
      const cls = level === 1
        ? 'text-sm font-bold text-primary mt-2 mb-1'
        : level === 2
        ? 'text-xs font-bold text-white/90 mt-1.5 mb-0.5 uppercase tracking-wide'
        : 'text-xs font-semibold text-white/70 mt-1';
      elements.push(<p key={i} className={cls}>{renderInline(content)}</p>);
      i++;
      continue;
    }

    // Bullet: - or * or •
    if (/^[-*•]\s+/.test(line.trim())) {
      const bulletLines: string[] = [];
      while (i < lines.length && /^[-*•]\s+/.test(lines[i].trim())) {
        bulletLines.push(lines[i].trim().replace(/^[-*•]\s+/, ''));
        i++;
      }
      elements.push(
        <ul key={i} className="my-1 space-y-0.5 pl-3">
          {bulletLines.map((b, bi) => (
            <li key={bi} className="flex gap-1.5 items-start">
              <span className="text-primary mt-0.5 text-[8px]">◈</span>
              <span>{renderInline(b)}</span>
            </li>
          ))}
        </ul>
      );
      continue;
    }

    // Horizontal rule
    if (/^[-─]{3,}$/.test(line.trim())) {
      elements.push(<hr key={i} className="border-white/10 my-1.5" />);
      i++;
      continue;
    }

    // Empty line → spacing
    if (line.trim() === '') {
      elements.push(<div key={i} className="h-1" />);
      i++;
      continue;
    }

    // Regular paragraph
    elements.push(
      <p key={i} className="leading-relaxed">{renderInline(line)}</p>
    );
    i++;
  }

  return <div className="space-y-0.5 text-xs not-italic font-normal">{elements}</div>;
}

// ───────────────────────────────────────────────────────────

export function FloatingChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<{ role: 'user' | 'bot'; text: string }[]>([
    { role: 'bot', text: "Hey! I'm **AEON** — Ankur's AI assistant.\n\nI know everything about his projects, architecture, and vision. Ask me anything about **Ankur Moran** or the **Aerocity ecosystem**!" }
  ]);
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setLoading(true);

    try {
      const result = await ankurInteractivePortfolioChatbot({ question: userMessage });
      setMessages(prev => [...prev, { role: 'bot', text: result.answer }]);
    } catch {
      setMessages(prev => [...prev, { role: 'bot', text: "Connection dropped. Try again in a moment." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed z-[999] bottom-20 md:bottom-6 right-4 md:right-6">
      {/* Floating Action Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className={cn(
          "w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center relative shadow-[0_0_20px_rgba(255,59,59,0.3)] transition-all duration-300 border focus:outline-none focus:ring-2 focus:ring-primary/40",
          isOpen
            ? "bg-black/90 border-white/20 text-white"
            : "bg-primary text-white border-primary/30 hover:shadow-[0_0_30px_rgba(255,59,59,0.5)]"
        )}
        aria-label="Toggle AI assistant"
      >
        <span className="absolute inset-0 rounded-full bg-primary/20 animate-ping opacity-75 pointer-events-none" />
        {isOpen ? <X className="w-5 h-5 md:w-6 md:h-6" /> : <Bot className="w-5 h-5 md:w-6 md:h-6" />}
      </motion.button>

      {/* Chat Window Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="absolute bottom-16 md:bottom-20 right-0 w-[calc(100vw-2rem)] sm:w-[380px] md:w-[420px] max-h-[500px] md:max-h-[600px] flex flex-col"
          >
            <Card className="glass-card border-primary/20 overflow-hidden flex flex-col h-[460px] md:h-[540px] shadow-[0_0_40px_rgba(255,59,59,0.15)] rounded-2xl bg-[#0A0A0E]/97 backdrop-blur-2xl">
              {/* Header */}
              <CardHeader className="bg-primary/5 border-b border-white/5 flex flex-row items-center justify-between p-4 shrink-0">
                <CardTitle className="flex items-center gap-2.5 text-sm font-headline font-bold uppercase tracking-tight text-primary">
                  <div className="p-1.5 rounded-lg bg-primary/10 text-primary">
                    <Bot className="w-4 h-4" />
                  </div>
                  AEON — Ankur's Assistant
                </CardTitle>
                <div className="flex items-center gap-2">
                  <span className="flex h-2 w-2 relative">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
                  </span>
                  <span className="text-[9px] font-code tracking-widest text-primary uppercase">LIVE</span>
                </div>
              </CardHeader>

              {/* Messages */}
              <CardContent
                className="flex-1 overflow-y-auto p-4 space-y-3.5 custom-scrollbar"
                ref={scrollRef}
              >
                {messages.map((msg, i) => (
                  <div
                    key={i}
                    className={cn(
                      "flex w-full gap-2.5 animate-in fade-in slide-in-from-bottom-2 duration-300",
                      msg.role === 'user' ? "flex-row-reverse" : "flex-row"
                    )}
                  >
                    {/* Avatar */}
                    <div className={cn(
                      "w-7 h-7 rounded-lg flex items-center justify-center shrink-0 border border-white/5 mt-0.5",
                      msg.role === 'user' ? "bg-white/5 text-muted-foreground" : "bg-primary/10 text-primary"
                    )}>
                      {msg.role === 'user' ? <User className="w-3.5 h-3.5" /> : <Bot className="w-3.5 h-3.5" />}
                    </div>

                    {/* Bubble */}
                    <div className={cn(
                      "max-w-[82%] p-3 rounded-xl",
                      msg.role === 'user'
                        ? "bg-white/[0.04] border border-white/5 text-foreground text-xs rounded-tr-none"
                        : "bg-primary/[0.04] border border-primary/10 text-foreground/90 rounded-tl-none"
                    )}>
                      {msg.role === 'bot'
                        ? <MarkdownMessage text={msg.text} />
                        : <p className="text-xs leading-relaxed">{msg.text}</p>
                      }
                    </div>
                  </div>
                ))}

                {/* Loading indicator */}
                {loading && (
                  <div className="flex gap-2.5">
                    <div className="w-7 h-7 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                      <Bot className="w-3.5 h-3.5" />
                    </div>
                    <div className="bg-primary/[0.03] border border-primary/10 p-3 rounded-xl rounded-tl-none flex items-center gap-2">
                      <span className="flex gap-1">
                        {[0, 1, 2].map(d => (
                          <span
                            key={d}
                            className="w-1.5 h-1.5 rounded-full bg-primary/60 animate-bounce"
                            style={{ animationDelay: `${d * 0.15}s` }}
                          />
                        ))}
                      </span>
                      <span className="text-[10px] text-muted-foreground font-code">Processing...</span>
                    </div>
                  </div>
                )}
              </CardContent>

              {/* Input */}
              <form onSubmit={handleSubmit} className="p-3 bg-black/30 border-t border-white/5 flex gap-2 shrink-0">
                <Input
                  placeholder="Ask about Ankur's projects..."
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  className="flex-1 bg-white/[0.02] border-white/10 focus:border-primary/40 focus:ring-1 focus:ring-primary/20 transition-all rounded-xl h-10 px-3.5 text-xs placeholder:text-muted-foreground/40"
                />
                <Button
                  type="submit"
                  disabled={loading}
                  className="rounded-xl w-10 h-10 p-0 bg-primary hover:bg-primary/90 text-white font-bold transition-all shrink-0 disabled:opacity-40"
                >
                  <Send className="w-3.5 h-3.5" />
                </Button>
              </form>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
