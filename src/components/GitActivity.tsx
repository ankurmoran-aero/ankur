"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { GitCommit, Star, GitFork, Clock } from "lucide-react";

interface Commit {
  sha: string;
  message: string;
  repo: string;
  repoUrl: string;
  date: string;
  url: string;
}

interface RepoStat {
  name: string;
  stars: number;
  forks: number;
  url: string;
}

function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  const hours = Math.floor(mins / 60);
  const days = Math.floor(hours / 24);
  if (days > 0) return `${days}d ago`;
  if (hours > 0) return `${hours}h ago`;
  if (mins > 0) return `${mins}m ago`;
  return "just now";
}

export function GitActivity() {
  const [commits, setCommits] = useState<Commit[]>([]);
  const [repos, setRepos] = useState<RepoStat[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function load() {
      try {
        // Fetch public events for the user
        const evRes = await fetch(
          "https://api.github.com/users/ankurmoran-aero/events/public?per_page=30",
          { headers: { "User-Agent": "ankur-portfolio" } }
        );
        const events = await evRes.json();

        const pushEvents = events
          .filter((e: any) => e.type === "PushEvent")
          .flatMap((e: any) =>
            e.payload.commits.slice(0, 2).map((c: any) => ({
              sha: c.sha?.slice(0, 7) ?? "?",
              message: c.message?.split("\n")[0].slice(0, 65) ?? "",
              repo: e.repo.name.replace("ankurmoran-aero/", ""),
              repoUrl: `https://github.com/${e.repo.name}`,
              date: e.created_at,
              url: `https://github.com/${e.repo.name}/commit/${c.sha}`,
            }))
          )
          .slice(0, 6);

        setCommits(pushEvents);

        // Fetch top repos by stars
        const repoRes = await fetch(
          "https://api.github.com/users/ankurmoran-aero/repos?sort=updated&per_page=10",
          { headers: { "User-Agent": "ankur-portfolio" } }
        );
        const repoData = await repoRes.json();
        const top = repoData
          .filter((r: any) => !r.fork)
          .sort((a: any, b: any) => b.stargazers_count - a.stargazers_count)
          .slice(0, 4)
          .map((r: any) => ({
            name: r.name,
            stars: r.stargazers_count,
            forks: r.forks_count,
            url: r.html_url,
          }));
        setRepos(top);
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  if (loading) {
    return (
      <div className="space-y-3 animate-pulse">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="h-12 rounded-lg bg-white/[0.03] border border-white/5" />
        ))}
      </div>
    );
  }

  if (error || commits.length === 0) return null;

  return (
    <section className="py-10 md:py-16 px-4 md:px-6 max-w-6xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <GitCommit className="w-4 h-4 text-primary" />
        <span className="text-[9px] font-code tracking-[0.35em] text-primary/80 uppercase">Live from GitHub</span>
        <div className="flex-1 h-px bg-gradient-to-r from-primary/20 to-transparent" />
        <span className="text-[8px] font-code text-muted-foreground/40 uppercase tracking-widest">Auto-refreshes</span>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        {/* Commits feed */}
        <div className="md:col-span-2 space-y-2">
          {commits.map((c, i) => (
            <motion.a
              key={c.sha + i}
              href={c.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="flex items-start gap-3 p-3 rounded-xl bg-white/[0.02] border border-white/5 hover:border-primary/25 hover:bg-white/[0.04] transition-all group block"
            >
              <span className="font-code text-[10px] text-primary/60 bg-primary/5 border border-primary/10 px-1.5 py-0.5 rounded mt-0.5 shrink-0">{c.sha}</span>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-white/80 truncate font-light leading-snug group-hover:text-white transition-colors">{c.message}</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-[9px] font-code text-primary/50">{c.repo}</span>
                  <span className="text-[8px] text-muted-foreground/40 flex items-center gap-1">
                    <Clock className="w-2.5 h-2.5" />{timeAgo(c.date)}
                  </span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Repo stats */}
        <div className="space-y-2">
          <p className="text-[9px] font-code text-muted-foreground/50 uppercase tracking-widest mb-3">Top Repos</p>
          {repos.map((r, i) => (
            <motion.a
              key={r.name}
              href={r.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, x: 8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.07 }}
              className="flex items-center justify-between p-3 rounded-xl bg-white/[0.02] border border-white/5 hover:border-primary/25 hover:bg-white/[0.04] transition-all group block"
            >
              <span className="text-xs font-code text-white/70 group-hover:text-white transition-colors truncate">{r.name}</span>
              <div className="flex items-center gap-2.5 shrink-0 ml-2">
                {r.stars > 0 && (
                  <span className="flex items-center gap-1 text-[10px] text-amber-400/70">
                    <Star className="w-2.5 h-2.5" />{r.stars}
                  </span>
                )}
                {r.forks > 0 && (
                  <span className="flex items-center gap-1 text-[10px] text-muted-foreground/50">
                    <GitFork className="w-2.5 h-2.5" />{r.forks}
                  </span>
                )}
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
