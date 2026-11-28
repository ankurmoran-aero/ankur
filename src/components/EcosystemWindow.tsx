"use client";

import { useState } from "react";
import { ArrowUpRight, Cloud, GitBranch, Terminal } from "lucide-react";

type SystemTab = {
  id: string;
  index: string;
  label: string;
  title: string;
  subtitle: string;
  href: string;
  command: string;
  steps: { name: string; detail: string }[];
  logs: string[];
};

const tabs: SystemTab[] = [
  {
    id: "cloud",
    index: "01",
    label: "Cloud",
    title: "Aerocity Cloud",
    subtitle: "4-agent Docker PaaS from GitHub or ZIP",
    href: "https://github.com/ankurmoran-aero/aerocitycloud",
    command: "deploy --source github.com/ankurmoran-aero/api",
    steps: [
      { name: "Discovery Scout", detail: "Maps runtime and entry points" },
      { name: "Security Auditor", detail: "Checks tokens and injections" },
      { name: "Build Architect", detail: "Writes Dockerfile and start.sh" },
      { name: "Deployment Engine", detail: "Isolates container and maps port" },
    ],
    logs: [
      "[scout] Detected Python 3.11 + FastAPI (main.py)",
      "[audit] Clean — zero exposed secrets",
      "[docker] Image built in 42s · RAM 61 MB",
    ],
  },
  {
    id: "cli",
    index: "02",
    label: "CLI",
    title: "Aerocity CLI",
    subtitle: "3-agent autonomous terminal workspace",
    href: "https://github.com/ankurmoran-aero/aerion-x",
    command: "aerion-x --workspace ./sandbox",
    steps: [
      { name: "Thinker", detail: "Maps workspace and writes technical spec" },
      { name: "Coder", detail: "Edits files inside isolated Workspace/" },
      { name: "Watchdog", detail: "Runs validation and resolves failures" },
      { name: "Shell Bridge", detail: "Installs dependencies and verifies run" },
    ],
    logs: [
      "[thinker] Spec: FastAPI + JWT + SQLite (4 files)",
      "[coder] Wrote main.py, auth.py, models.py",
      "[shell] Verified at http://localhost:8000",
    ],
  },
  {
    id: "git",
    index: "03",
    label: "GitPushBot",
    title: "GitPushBot",
    subtitle: "Git workflow inside Telegram chat",
    href: "https://github.com/ankurmoran-aero/GitPushBot",
    command: "/analyze -> /fix -> open PR",
    steps: [
      { name: "Repo Browser", detail: "Stateful directory navigation via inline UI" },
      { name: "Code Review", detail: "GPT-4o summaries and issue detection" },
      { name: "Patch Commit", detail: "Generates diff and commits via PyGithub" },
      { name: "PR Automation", detail: "Creates branch and opens pull request" },
    ],
    logs: [
      "[github] Loaded main branch (12 files)",
      "[ai] Found unhandled rejection in route.ts:42",
      "[pr] Opened pull request #7 on fix/error-handling",
    ],
  },
];

const icons = {
  cloud: Cloud,
  cli: Terminal,
  git: GitBranch,
};

export function EcosystemWindow() {
  const [activeId, setActiveId] = useState<string>("cloud");
  const current = tabs.find((t) => t.id === activeId) ?? tabs[0];
  const ActiveIcon = icons[current.id as keyof typeof icons];

  return (
    <div className="glass-window overflow-hidden rounded-2xl">
      {/* Window title bar */}
      <div className="glass-window-bar flex h-11 items-center justify-between px-4">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-white/[0.14]" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/[0.14]" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/[0.14]" />
          </div>
          <span className="font-mono text-[12px] text-[#9a9aa6]">
            aerocity-system
          </span>
        </div>

        <div className="flex items-center gap-2 font-mono text-[12px] text-[#6c6c78] tabular-nums">
          <span className="h-1.5 w-1.5 rounded-full bg-[#38bdf8]" />
          <span>Online</span>
        </div>
      </div>

      {/* Tab strip */}
      <div
        role="tablist"
        aria-label="Aerocity ecosystem modules"
        className="grid grid-cols-3 gap-1 border-b border-white/[0.06] bg-white/[0.015] p-1.5"
      >
        {tabs.map((tab) => {
          const isActive = tab.id === current.id;
          return (
            <button
              key={tab.id}
              role="tab"
              type="button"
              aria-selected={isActive}
              onClick={() => setActiveId(tab.id)}
              className={`flex h-9 items-center justify-center gap-2 rounded-lg px-3 text-[13px] font-medium transition-[background-color,color,border-color] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isActive
                  ? "border border-white/[0.10] bg-white/[0.07] text-[#f2f2f5] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
                  : "border border-transparent text-[#6c6c78] hover:bg-white/[0.03] hover:text-[#9a9aa6]"
              }`}
            >
              <span className="font-mono text-[12px] text-[#38bdf8] tabular-nums">
                {tab.index}
              </span>
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Window body */}
      <div className="space-y-4 p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.04] text-[#9a9aa6]">
              <ActiveIcon className="h-4 w-4" strokeWidth={1.5} />
            </div>
            <div>
              <h2 className="text-[15px] font-medium text-[#f2f2f5]">
                {current.title}
              </h2>
              <p className="text-[13px] text-[#9a9aa6]">{current.subtitle}</p>
            </div>
          </div>

          <a
            href={current.href}
            target="_blank"
            rel="noreferrer"
            className="flex h-8 shrink-0 items-center gap-1 rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 font-mono text-[12px] text-[#9a9aa6] transition-[background-color,color,border-color] duration-150 hover:border-white/[0.16] hover:bg-white/[0.07] hover:text-[#f2f2f5]"
          >
            <span>Repo</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
          </a>
        </div>

        {/* Command line bar */}
        <div className="glass-pane flex items-center gap-2 rounded-[10px] px-3 py-2.5 font-mono text-[12px]">
          <span className="select-none text-[#38bdf8]">$</span>
          <span className="truncate text-[#f2f2f5]">{current.command}</span>
        </div>

        {/* Pipeline stages */}
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {current.steps.map((step, i) => (
            <div
              key={step.name}
              className="glass-pane rounded-[10px] p-3"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[13px] font-medium text-[#f2f2f5]">
                  {step.name}
                </span>
                <span className="font-mono text-[12px] text-[#6c6c78] tabular-nums">
                  0{i + 1}
                </span>
              </div>
              <p className="mt-1 text-[12px] leading-snug text-[#9a9aa6]">
                {step.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Output telemetry */}
        <div className="glass-pane space-y-1.5 rounded-[10px] bg-black/50 p-3 font-mono text-[12px] leading-relaxed">
          {current.logs.map((line) => (
            <div key={line} className="truncate text-[#9a9aa6]">
              {line}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
