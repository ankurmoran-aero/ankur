"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bot, X, Send, User } from "lucide-react";
import { ankurInteractivePortfolioChatbot } from "@/ai/flows/ankur-interactive-portfolio-chatbot";
import { cn } from "@/lib/utils";

function MarkdownMessage({ text }: { text: string }) {
  const lines = text.split("\n");

  const renderInline = (str: string): React.ReactNode => {
    const parts = str.split(/(\*\*[^*]+\*\*|__[^_]+__|`[^`]+`)/g);
    return parts.map((part, i) => {
      if (/^\*\*(.+)\*\*$/.test(part) || /^__(.+)__$/.test(part)) {
        const inner = part.replace(/^\*\*|\*\*$|^__|__$/g, "");
        return (
          <strong key={i} className="font-medium text-[#f2f2f5]">
            {inner}
          </strong>
        );
      }
      if (/^`(.+)`$/.test(part)) {
        return (
          <code
            key={i}
            className="rounded bg-white/[0.08] px-1.5 py-0.5 font-mono text-[12px] text-[#f2f2f5]"
          >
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

    if (line.trim().startsWith("```")) {
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        codeLines.push(lines[i]);
        i++;
      }
      elements.push(
        <pre
          key={i}
          className="my-2 overflow-x-auto rounded-lg border border-white/[0.08] bg-black/70 p-2.5"
        >
          <code className="whitespace-pre font-mono text-[12px] text-[#f2f2f5]">
            {codeLines.join("\n")}
          </code>
        </pre>
      );
      i++;
      continue;
    }

    const headingMatch = line.match(/^(#{1,3})\s+(.+)/);
    if (headingMatch) {
      const content = headingMatch[2];
      elements.push(
        <p key={i} className="mt-2 mb-1 text-[13px] font-medium text-[#f2f2f5]">
          {renderInline(content)}
        </p>
      );
      i++;
      continue;
    }

    if (/^[-*•]\s+/.test(line.trim())) {
      const bulletLines: string[] = [];
      while (i < lines.length && /^[-*•]\s+/.test(lines[i].trim())) {
        bulletLines.push(lines[i].trim().replace(/^[-*•]\s+/, ""));
        i++;
      }
      elements.push(
        <ul key={i} className="my-1.5 space-y-1 pl-1">
          {bulletLines.map((b, bi) => (
            <li key={bi} className="flex items-start gap-2">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#6c6c78]" />
              <span>{renderInline(b)}</span>
            </li>
          ))}
        </ul>
      );
      continue;
    }

    if (/^[-─]{3,}$/.test(line.trim())) {
      elements.push(<hr key={i} className="my-2 border-white/[0.08]" />);
      i++;
      continue;
    }

    if (line.trim() === "") {
      elements.push(<div key={i} className="h-1.5" />);
      i++;
      continue;
    }

    elements.push(
      <p key={i} className="leading-relaxed">
        {renderInline(line)}
      </p>
    );
    i++;
  }

  return <div className="space-y-1 text-[13px] text-[#9a9aa6]">{elements}</div>;
}

export function FloatingChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<
    { role: "user" | "bot"; text: string }[]
  >([
    {
      role: "bot",
      text: "I am **AEON**, Ankur's assistant. Ask about **Aerocity Cloud**, **Aerocity CLI**, **GitPushBot**, or his engineering stack.",
    },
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
    setInput("");
    setMessages((prev) => [...prev, { role: "user", text: userMessage }]);
    setLoading(true);

    try {
      const result = await ankurInteractivePortfolioChatbot({
        question: userMessage,
      });
      setMessages((prev) => [...prev, { role: "bot", text: result.answer }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "bot",
          text: "Connection dropped. Try again in a moment.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed right-4 bottom-4 z-[999] sm:right-6 sm:bottom-6">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="glass-window absolute right-0 bottom-16 flex h-[480px] w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl sm:w-[392px]"
          >
            {/* Window header */}
            <div className="glass-window-bar flex h-12 shrink-0 items-center justify-between px-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-7 w-7 items-center justify-center rounded-md border border-white/[0.08] bg-white/[0.04] text-[#f2f2f5]">
                  <Bot className="h-4 w-4" strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-[13px] font-medium leading-none text-[#f2f2f5]">
                    AEON Assistant
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5 font-mono text-[12px] text-[#9a9aa6]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#38bdf8]" />
                  <span>Online</span>
                </div>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close AI assistant"
                  className="flex h-7 w-7 items-center justify-center rounded-md text-[#9a9aa6] transition-[background-color,color] duration-150 hover:bg-white/[0.06] hover:text-[#f2f2f5]"
                >
                  <X className="h-4 w-4" strokeWidth={1.5} />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div
              ref={scrollRef}
              className="flex-1 space-y-3 overflow-y-auto p-4"
            >
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={cn(
                    "flex w-full gap-2.5",
                    msg.role === "user" ? "flex-row-reverse" : "flex-row"
                  )}
                >
                  <div
                    className={cn(
                      "mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-white/[0.08]",
                      msg.role === "user"
                        ? "bg-white/[0.06] text-[#f2f2f5]"
                        : "bg-white/[0.03] text-[#9a9aa6]"
                    )}
                  >
                    {msg.role === "user" ? (
                      <User className="h-3.5 w-3.5" strokeWidth={1.5} />
                    ) : (
                      <Bot className="h-3.5 w-3.5" strokeWidth={1.5} />
                    )}
                  </div>

                  <div
                    className={cn(
                      "max-w-[82%] rounded-[10px] border p-3",
                      msg.role === "user"
                        ? "border-white/[0.10] bg-white/[0.06] text-[13px] text-[#f2f2f5]"
                        : "border-white/[0.06] bg-white/[0.025] text-[#9a9aa6]"
                    )}
                  >
                    {msg.role === "bot" ? (
                      <MarkdownMessage text={msg.text} />
                    ) : (
                      <p className="leading-relaxed">{msg.text}</p>
                    )}
                  </div>
                </div>
              ))}

              {loading && (
                <div className="flex gap-2.5">
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-white/[0.08] bg-white/[0.03] text-[#9a9aa6]">
                    <Bot className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </div>
                  <div className="rounded-[10px] border border-white/[0.06] bg-white/[0.025] px-3 py-2.5 font-mono text-[12px] text-[#9a9aa6]">
                    Thinking
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <form
              onSubmit={handleSubmit}
              className="flex shrink-0 gap-2 border-t border-white/[0.07] bg-white/[0.015] p-3"
            >
              <input
                type="text"
                placeholder="Ask about projects or stack"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="h-10 flex-1 rounded-lg border border-white/[0.09] bg-black/50 px-3 text-[13px] text-[#f2f2f5] placeholder:text-[#6c6c78] transition-[border-color,background-color] duration-150 focus:border-[#38bdf8]/60 focus:outline-none"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                aria-label="Send message"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#f2f2f5] text-[#050507] transition-[background-color,opacity,transform] duration-150 hover:bg-white active:scale-[0.97] disabled:opacity-40"
              >
                <Send className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Trigger button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label="Toggle AI assistant"
        aria-expanded={isOpen}
        className="glass-bar flex h-12 w-12 items-center justify-center rounded-xl text-[#f2f2f5] transition-[background-color,border-color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-white/[0.18] hover:bg-[#14141a]/90 active:scale-[0.97]"
      >
        {isOpen ? (
          <X className="h-5 w-5" strokeWidth={1.5} />
        ) : (
          <Bot className="h-5 w-5" strokeWidth={1.5} />
        )}
      </button>
    </div>
  );
}
