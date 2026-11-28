"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Github, Mail, Send } from "lucide-react";
import { EcosystemWindow } from "@/components/EcosystemWindow";

const EMAIL = "ankurmoran96@gmail.com";
const GH = "https://github.com/ankurmoran-aero";

type Project = {
  n: string;
  name: string;
  category: string;
  desc: string;
  stack: string[];
  href: string;
  span: string;
  highlights?: string[];
};

const projects: Project[] = [
  {
    n: "01",
    name: "Aerocity Cloud",
    category: "AI-native PaaS",
    desc: "Deploys Telegram bots, APIs, and web apps straight from a GitHub URL or ZIP file. Runs container isolation, Fernet token encryption, GitHub push webhooks, and live build logs in chat.",
    stack: ["Python", "Docker SDK", "FastAPI", "Telegram API"],
    href: `${GH}/aerocitycloud`,
    span: "lg:col-span-7",
    highlights: ["Scout", "Audit", "Build", "Deploy"],
  },
  {
    n: "02",
    name: "Aerocity CLI",
    category: "Autonomous coding agent",
    desc: "A terminal agent built around Thinker, Coder, and Watchdog loops inside a sandboxed Workspace directory.",
    stack: ["Python", "LLM agents", "CLI"],
    href: `${GH}/aerion-x`,
    span: "lg:col-span-5",
  },
  {
    n: "03",
    name: "GitPushBot",
    category: "Git from Telegram",
    desc: "Turns a Telegram chat into a Git workstation to browse, edit, fix, and open pull requests through inline menus.",
    stack: ["python-telegram-bot", "PyGithub", "OpenAI"],
    href: `${GH}/GitPushBot`,
    span: "lg:col-span-5",
  },
  {
    n: "04",
    name: "Anikah",
    category: "Telegram search bot",
    desc: "A Gen-Z AI web synthesis bot with persistent conversation state, live article fetching, and multilingual responses across English, Hinglish, and Assamese-English.",
    stack: ["pyTeleBot", "LLMs", "Web search"],
    href: "https://t.me/aerocityai",
    span: "lg:col-span-7",
  },
];

const stack = [
  "Python",
  "TypeScript",
  "FastAPI",
  "Docker",
  "Linux",
  "Next.js",
  "Telegram Bots",
  "LLM Agents",
  "Git",
];

const profileSpecs = [
  { label: "Based in", value: "Assam, India" },
  { label: "Studying", value: "Class 10" },
  { label: "Organization", value: "Aerocity AI" },
  { label: "Status", value: "Open to collaborate" },
];

export default function Home() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
      {/* Hero */}
      <section className="flex min-h-[calc(100svh-5rem)] items-center py-12 sm:py-16 lg:py-20">
        <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="animate-enter space-y-6 lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-md border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 font-mono text-[12px] text-[#a3a3a3]">
              <span className="h-1.5 w-1.5 rounded-full bg-white/70" />
              <span>Building from Assam, India</span>
            </div>

            <div className="space-y-4">
              <h1 className="font-display text-[44px] font-medium leading-[1.04] tracking-[-0.02em] text-[#f5f5f5] sm:text-[56px] lg:text-[64px]">
                Ankur Moran
              </h1>
              <p className="max-w-lg text-[17px] leading-[1.6] text-[#a3a3a3] sm:text-[18px]">
                15-year-old developer and founder of{" "}
                <span className="text-[#f5f5f5]">Aerocity AI</span>. I build
                backend infrastructure, autonomous coding agents, and Telegram
                automation systems.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a href="#work" className="btn-primary">
                <span>See work</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
              </a>
              <a href={`mailto:${EMAIL}`} className="btn-glass">
                <Mail className="h-4 w-4 text-[#a3a3a3]" strokeWidth={1.5} />
                <span>Email me</span>
              </a>
            </div>
          </div>

          <div className="animate-enter-delay-1 lg:col-span-6">
            <EcosystemWindow />
          </div>
        </div>
      </section>

      {/* Selected work */}
      <section id="work" className="scroll-mt-24 py-16 sm:py-24">
        <div className="mb-8 flex items-end justify-between gap-4 border-b border-white/[0.07] pb-5">
          <div>
            <p className="font-mono text-[12px] text-[#737373]">Portfolio</p>
            <h2 className="font-display mt-1 text-[28px] font-medium leading-[1.15] tracking-[-0.015em] text-[#f5f5f5] sm:text-[32px]">
              Selected work
            </h2>
          </div>
          <span className="font-mono text-[12px] text-[#737373] tabular-nums">
            04 projects
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-12">
          {projects.map((p) => (
            <a
              key={p.n}
              href={p.href}
              target="_blank"
              rel="noreferrer"
              className={`glass-window glass-window-interactive group flex flex-col overflow-hidden rounded-2xl ${p.span}`}
            >
              {/* Window chrome header */}
              <div className="glass-window-bar flex h-11 items-center justify-between px-5">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[12px] text-white/55 tabular-nums">
                    {p.n}
                  </span>
                  <span className="text-[13px] text-[#a3a3a3]">
                    {p.category}
                  </span>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 text-[#737373] transition-[color,transform] duration-150 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#f5f5f5]"
                  strokeWidth={1.5}
                />
              </div>

              {/* Window body */}
              <div className="flex flex-1 flex-col justify-between gap-6 p-6">
                <div className="space-y-3">
                  <h3 className="text-[22px] font-medium tracking-[-0.02em] text-[#f5f5f5] transition-colors duration-150 group-hover:text-white">
                    {p.name}
                  </h3>
                  <p className="text-[14px] leading-[1.6] text-[#a3a3a3]">
                    {p.desc}
                  </p>

                  {p.highlights && (
                    <div className="grid grid-cols-2 gap-2 pt-2 sm:grid-cols-4">
                      {p.highlights.map((stage, idx) => (
                        <div
                          key={stage}
                          className="glass-pane flex items-center justify-between rounded-lg px-2.5 py-2"
                        >
                          <span className="text-[12px] text-[#f5f5f5]">
                            {stage}
                          </span>
                          <span className="font-mono text-[12px] text-[#737373] tabular-nums">
                            {idx + 1}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap gap-2">
                  {p.stack.map((item) => (
                    <span key={item} className="meta-tag">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* About */}
      <section id="about" className="scroll-mt-24 py-16 sm:py-24">
        <div className="mb-8 flex items-end justify-between gap-4 border-b border-white/[0.07] pb-5">
          <div>
            <p className="font-mono text-[12px] text-[#737373]">Profile</p>
            <h2 className="font-display mt-1 text-[28px] font-medium leading-[1.15] tracking-[-0.015em] text-[#f5f5f5] sm:text-[32px]">
              About
            </h2>
          </div>
          <span className="font-mono text-[12px] text-[#737373]">
            Aerocity AI
          </span>
        </div>

        <div className="glass-window overflow-hidden rounded-2xl">
          <div className="glass-window-bar flex h-11 items-center justify-between px-5">
            <span className="font-mono text-[12px] text-[#a3a3a3]">
              profile.json
            </span>
            <span className="font-mono text-[12px] text-[#737373]">
              Assam, India
            </span>
          </div>

          <div className="grid grid-cols-1 gap-8 p-6 sm:p-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <p className="text-[22px] font-medium leading-[1.35] tracking-[-0.02em] text-[#f5f5f5] sm:text-[26px]">
                I started building a year ago and never stopped.
              </p>
              <p className="text-[15px] leading-[1.65] text-[#a3a3a3]">
                I focus on systems that run on their own — deployment
                pipelines, autonomous agents, and Telegram developer tooling. My
                goal is to make infrastructure and agent workflows feel direct
                and dependable from any environment.
              </p>
            </div>

            <div className="space-y-6 lg:col-span-5">
              <dl className="grid grid-cols-2 gap-3">
                {profileSpecs.map((spec) => (
                  <div
                    key={spec.label}
                    className="glass-pane rounded-[10px] p-3.5"
                  >
                    <dt className="font-mono text-[12px] text-[#737373]">
                      {spec.label}
                    </dt>
                    <dd className="mt-1 text-[14px] font-medium text-[#f5f5f5]">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div>
                <p className="mb-2.5 font-mono text-[12px] text-[#737373]">
                  Toolkit
                </p>
                <div className="flex flex-wrap gap-2">
                  {stack.map((s) => (
                    <span key={s} className="meta-tag">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="scroll-mt-24 py-16 sm:py-24">
        <div className="glass-window overflow-hidden rounded-2xl">
          <div className="glass-window-bar flex h-11 items-center justify-between px-5">
            <span className="font-mono text-[12px] text-[#a3a3a3]">
              contact.sh
            </span>
            <span className="font-mono text-[12px] text-[#737373]">
              Direct channels
            </span>
          </div>

          <div className="flex flex-col justify-between gap-8 p-6 sm:p-10 lg:flex-row lg:items-end">
            <div className="space-y-4">
              <h2 className="font-display text-[32px] font-medium leading-[1.1] tracking-[-0.015em] text-[#f5f5f5] sm:text-[44px]">
                Have an idea?
                <span className="block text-[#737373]">
                  Let&apos;s build it
                </span>
              </h2>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={`mailto:${EMAIL}`}
                  className="font-mono text-[15px] text-[#f5f5f5] underline decoration-white/25 underline-offset-4 transition-colors duration-150 hover:decoration-white sm:text-[17px]"
                >
                  {EMAIL}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex h-8 items-center gap-1.5 rounded-md border border-white/[0.08] bg-white/[0.04] px-2.5 font-mono text-[12px] text-[#a3a3a3] transition-[background-color,color,border-color] duration-150 hover:border-white/[0.16] hover:bg-white/[0.08] hover:text-[#f5f5f5]"
                >
                  {copied ? (
                    <>
                      <Check
                        className="h-3.5 w-3.5 text-white"
                        strokeWidth={1.5}
                      />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" strokeWidth={1.5} />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={GH}
                target="_blank"
                rel="noreferrer"
                className="btn-glass"
              >
                <Github className="h-4 w-4 text-[#a3a3a3]" strokeWidth={1.5} />
                <span>GitHub</span>
              </a>
              <a
                href="https://t.me/ankurslys"
                target="_blank"
                rel="noreferrer"
                className="btn-glass"
              >
                <Send className="h-4 w-4 text-[#a3a3a3]" strokeWidth={1.5} />
                <span>Telegram</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
