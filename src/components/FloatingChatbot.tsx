"use client";

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, X, Send, Loader2, Sparkles, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ankurInteractivePortfolioChatbot } from '@/ai/flows/ankur-interactive-portfolio-chatbot';
import { cn } from '@/lib/utils';

export function FloatingChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<{ role: 'user' | 'bot'; text: string }[]>([
    { role: 'bot', text: "Systems online. I'm Ankur's Neural Assistant. Ask me anything about his AI architecture, vocals, or strategic plans!" }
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
    } catch (error) {
      setMessages(prev => [...prev, { role: 'bot', text: "Connection latency detected. Let's try again in a bit!" }]);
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
            <Card className="glass-card border-primary/20 overflow-hidden flex flex-col h-[450px] md:h-[520px] shadow-[0_0_40px_rgba(255,59,59,0.15)] rounded-2xl bg-[#0E0E12]/95 backdrop-blur-2xl">
              <CardHeader className="bg-primary/5 border-b border-white/5 flex flex-row items-center justify-between p-4">
                <CardTitle className="flex items-center gap-2.5 text-sm md:text-base font-headline font-bold uppercase tracking-tight text-primary">
                  <div className="p-1.5 rounded-lg bg-primary/10 text-primary">
                    <Bot className="w-4 h-4 md:w-5 md:h-5" />
                  </div>
                  Neural Assistant
                </CardTitle>
                <div className="flex items-center gap-2">
                  <span className="flex h-2 w-2 relative">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                  </span>
                  <span className="text-[9px] font-code tracking-widest text-primary uppercase">v4.6_ACTIVE</span>
                </div>
              </CardHeader>

              <CardContent 
                className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar bg-black/10"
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
                    <div className={cn(
                      "w-7 h-7 rounded-lg flex items-center justify-center shrink-0 border border-white/5",
                      msg.role === 'user' ? "bg-white/5 text-muted-foreground" : "bg-primary/10 text-primary"
                    )}>
                      {msg.role === 'user' ? <User className="w-3.5 h-3.5" /> : <Bot className="w-3.5 h-3.5" />}
                    </div>
                    <div className={cn(
                      "max-w-[80%] p-3 rounded-xl text-xs leading-relaxed",
                      msg.role === 'user'
                        ? "bg-white/[0.04] border border-white/5 text-foreground rounded-tr-none"
                        : "bg-primary/[0.05] border border-primary/15 text-foreground rounded-tl-none font-light italic"
                    )}>
                      {msg.text}
                    </div>
                  </div>
                ))}
                {loading && (
                  <div className="flex gap-2.5">
                    <div className="w-7 h-7 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                      <Bot className="w-3.5 h-3.5" />
                    </div>
                    <div className="bg-primary/[0.03] border border-primary/10 p-3 rounded-xl rounded-tl-none flex items-center justify-center">
                      <Loader2 className="w-3.5 h-3.5 text-primary animate-spin" />
                    </div>
                  </div>
                )}
              </CardContent>

              <form onSubmit={handleSubmit} className="p-3 bg-[#0E0E12] border-t border-white/5 flex gap-2">
                <Input
                  placeholder="Query system capabilities..."
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  className="flex-1 bg-white/[0.02] border-white/10 focus:border-primary/40 focus:ring-1 focus:ring-primary/40 transition-all rounded-xl h-10 px-3.5 text-xs text-foreground placeholder:text-muted-foreground/40"
                />
                <Button 
                  type="submit" 
                  disabled={loading} 
                  className="rounded-xl w-10 h-10 p-0 bg-primary hover:bg-primary/95 text-background font-bold transition-all shrink-0"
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
