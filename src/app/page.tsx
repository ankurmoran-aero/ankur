"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Github, Mail, Send } from "lucide-react";

const EMAIL = "ankurmoran96@gmail.com";
const GH = "https://github.com/ankurmoran-aero";

const projects = [
  {
    n: "01",
    name: "Aerocity Cloud",
    tag: "AI-native PaaS",
    desc: "Deploys Telegram bots, APIs and web apps straight from a GitHub URL or ZIP. Docker isolation, encrypted tokens, push-to-deploy webhooks, live build logs in chat.",
    stack: ["Python", "Docker SDK", "FastAPI", "Telegram API"],
    href: `${GH}/aerocitycloud`,
  },
  {
    n: "02",
    name: "Aerocity CLI",
    tag: "Autonomous coding agent",
    desc: "A terminal agent that plans, writes and runs code inside a sandboxed workspace. One command: aerocity.",
    stack: ["Python", "LLM agents", "CLI"],
    href: `${GH}/aerocity`,
  },
  {
    n: "03",
    name: "GitPushBot",
    tag: "Git from your phone",
    desc: "Turns a Telegram chat into a Git workstation — browse, edit, push and pull any repo through inline menus.",
    stack: ["python-telegram-bot", "PyGithub", "OpenAI"],
    href: `${GH}/GitPushBot`,
  },
  {
    n: "04",
    name: "Anikah",
    tag: "Live · Telegram",
    desc: "A sarcastic Gen-Z AI search bot with real personality instead of corporate politeness.",
    stack: ["pyTeleBot", "LLMs", "Search"],
    href: "https://t.me/aerocityai",
  },
];

const stack = ["Python", "TypeScript", "FastAPI", "Docker", "Linux", "Next.js", "Telegram Bots", "LLM Agents", "Git"];

const up = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

function Label({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 mb-10 sm:mb-14">
      <span className="font-mono text-[11px] tracking-[0.3em] uppercase text-[var(--accent)]">{children}</span>
      <span className="h-px flex-1 bg-white/10" />
    </div>
  );
}

export default function Home() {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
      {/* HERO */}
      <section className="min-h-[88svh] flex flex-col justify-center py-16">
        <motion.div initial="hidden" animate="show" transition={{ staggerChildren: 0.12 }}>
          <motion.p variants={up} className="font-mono text-xs sm:text-sm text-white/50 mb-6 flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-[var(--accent)] opacity-60 animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent)]" />
            </span>
            Building from Assam, India
          </motion.p>
          <motion.h1
            variants={up}
            className="font-serif text-[15vw] sm:text-[11vw] lg:text-[9.5rem] leading-[0.88] tracking-[-0.03em] text-white"
          >
            Ankur <em className="text-[var(--accent)]">Moran</em>
          </motion.h1>
          <motion.p variants={up} className="mt-8 max-w-xl text-base sm:text-lg text-white/60 leading-relaxed">
            15-year-old developer and founder of <span className="text-white">Aerocity AI</span>. I build backend
            infrastructure, autonomous agents and Telegram bots that people actually use.
          </motion.p>
          <motion.div variants={up} className="mt-10 flex flex-wrap gap-3">
            <a href="#work" className="btn-primary">See my work <ArrowUpRight className="h-4 w-4" /></a>
            <a href={`mailto:${EMAIL}`} className="btn-ghost"><Mail className="h-4 w-4" /> Email me</a>
          </motion.div>
        </motion.div>
      </section>

      {/* WORK */}
      <section id="work" className="py-20 sm:py-28 scroll-mt-20">
        <Label>Selected work</Label>
        <div className="divide-y divide-white/10 border-y border-white/10">
          {projects.map((p) => (
            <motion.a
              key={p.n}
              href={p.href}
              target="_blank"
              rel="noreferrer"
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-60px" }}
              variants={up}
              className="group grid grid-cols-12 gap-4 py-8 sm:py-10 transition-colors hover:bg-white/[0.02]"
            >
              <span className="col-span-2 sm:col-span-1 font-mono text-xs text-white/40 pt-2">{p.n}</span>
              <div className="col-span-10 sm:col-span-5">
                <h3 className="font-serif text-3xl sm:text-5xl text-white group-hover:text-[var(--accent)] transition-colors flex items-start gap-2">
                  {p.name}
                  <ArrowUpRight className="h-5 w-5 mt-2 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                </h3>
                <p className="font-mono text-xs uppercase tracking-widest text-white/40 mt-2">{p.tag}</p>
              </div>
              <div className="col-span-12 sm:col-span-6 sm:pt-2 col-start-3 sm:col-start-auto">
                <p className="text-white/60 leading-relaxed">{p.desc}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.stack.map((s) => (
                    <span key={s} className="chip">{s}</span>
                  ))}
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-20 sm:py-28 scroll-mt-20">
        <Label>About</Label>
        <div className="grid lg:grid-cols-12 gap-10">
          <motion.p
            initial="hidden" whileInView="show" viewport={{ once: true }} variants={up}
            className="lg:col-span-7 font-serif text-3xl sm:text-4xl leading-[1.2] text-white/90"
          >
            I started building a year ago and never stopped. I like systems that run on their own —
            <span className="text-white/40"> deployment pipelines, agents, bots — and making powerful tools feel simple.</span>
          </motion.p>
          <motion.div
            initial="hidden" whileInView="show" viewport={{ once: true }} variants={up}
            className="lg:col-span-5 space-y-8"
          >
            <dl className="grid grid-cols-2 gap-6 font-mono text-sm">
              {[["Based in", "Assam, India"], ["Studying", "Class 10"], ["Running", "Aerocity AI"], ["Status", "Open to collab"]].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-white/40 text-xs uppercase tracking-widest">{k}</dt>
                  <dd className="text-white mt-1">{v}</dd>
                </div>
              ))}
            </dl>
            <div>
              <p className="text-white/40 text-xs uppercase tracking-widest font-mono mb-3">Toolkit</p>
              <div className="flex flex-wrap gap-2">
                {stack.map((s) => <span key={s} className="chip">{s}</span>)}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-24 sm:py-36 scroll-mt-20">
        <Label>Contact</Label>
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={up}>
          <h2 className="font-serif text-5xl sm:text-7xl lg:text-8xl leading-[0.95] tracking-tight text-white">
            Have an idea?<br /><em className="text-white/40">Let&apos;s build it.</em>
          </h2>
          <a
            href={`mailto:${EMAIL}`}
            className="mt-10 inline-block font-mono text-base sm:text-2xl text-[var(--accent)] underline decoration-white/20 underline-offset-8 hover:decoration-[var(--accent)] transition break-all"
          >
            {EMAIL}
          </a>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href={GH} target="_blank" rel="noreferrer" className="btn-ghost"><Github className="h-4 w-4" /> GitHub</a>
            <a href="https://t.me/ankurslys" target="_blank" rel="noreferrer" className="btn-ghost"><Send className="h-4 w-4" /> Telegram</a>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
