"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { PROBLEMS, RIVALS, ACHIEVEMENTS } from "@/lib/data";
import { loadProfile, Profile } from "@/lib/store";

export default function Home() {
  const [profile, setProfile] = useState<Profile | null>(null);
  useEffect(() => setProfile(loadProfile()), []);

  const top = [...RIVALS].sort((a, b) => b.elo - a.elo).slice(0, 3);

  return (
    <div>
      {/* HUD bar */}
      <div className="mt-4 flex flex-wrap items-center gap-3 rounded-lg border border-cyan-400/20 bg-panel px-4 py-2 text-xs text-zinc-400">
        <span className="flex items-center gap-2 text-emerald-400">
          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" /> SYS.ONLINE
        </span>
        <span>● {PROBLEMS.length} problems</span>
        <span>● {RIVALS.length} ranked rivals</span>
        <span>● 10 categories</span>
        <span className="ml-auto hidden sm:inline">Daily challenge resets at midnight</span>
      </div>

      {/* Hero */}
      <section className="arena-grid relative overflow-hidden rounded-2xl border border-white/10 px-6 py-14 text-center sm:py-20">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-violet-600/20 via-transparent to-transparent" />
        <div className="relative">
          <div className="mx-auto mb-6 flex h-28 w-28 animate-floaty items-center justify-center rounded-full border border-cyan-400/50 bg-cyan-400/10 text-5xl shadow-[0_0_60px_rgba(34,211,238,0.35)]">
            ⚔️
          </div>
          <h1 className="font-display text-4xl font-black leading-tight text-white sm:text-6xl">
            <span className="glow-text text-cyan-300">CODE</span>{" "}
            <span className="text-transparent" style={{ WebkitTextStroke: "2px #a78bfa" }}>
              COMPETE
            </span>{" "}
            <span className="glow-text text-fuchsia-400">DOMINATE</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-zinc-300">
            The competitive coding arena for students. Challenge rivals at your skill
            level in live 1v1 battles, climb the Elo leaderboard, earn XP and badges —
            and represent your college.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href={profile ? "/battle" : "/profile"}
              className="animate-pulse-ring rounded-lg bg-gradient-to-r from-cyan-500 to-violet-600 px-6 py-3 font-bold text-white"
            >
              ⚔ Find a Match
            </Link>
            <Link
              href="/problems"
              className="rounded-lg border border-white/20 bg-white/5 px-6 py-3 font-bold text-white hover:bg-white/10"
            >
              Browse Problems
            </Link>
          </div>
          <div className="mt-10 flex flex-wrap justify-center gap-3 text-sm">
            {[
              ["13", "problems"],
              ["10", "demo rivals"],
              ["12", "badges"],
              ["3", "colleges in Jaipur"],
            ].map(([n, label]) => (
              <div key={label} className="hud-panel rounded-lg px-5 py-3">
                <div className="font-display text-2xl font-bold text-white">{n}</div>
                <div className="text-zinc-400">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ticker */}
      <div className="mt-4 overflow-hidden rounded-lg border border-white/10 bg-panel py-2">
        <div className="animate-ticker flex w-max gap-8 whitespace-nowrap text-sm text-zinc-400">
          {[...Array(2)].map((_, k) => (
            <span key={k}>
              {RIVALS.slice(0, 5)
                .map((r) => `⚡ ${r.name} · ${r.elo} Elo · ${r.college}`)
                .join("   —   ")}
            </span>
          ))}
        </div>
      </div>

      {/* How a battle works */}
      <section className="mt-10">
        <h2 className="font-display text-xl font-bold text-white">How a battle works</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {[
            ["1 · Find Match", "Pick your tier — Beginner, Intermediate, Advanced or Random. We pair you with a rival in your Elo band."],
            ["2 · Code Live", "Same problem, same 15-minute clock. Your orb brightens as your tests pass; theirs tracks their progress."],
            ["3 · Win Elo & XP", "First correct solution wins. Elo updates with K=32, XP and badges are awarded instantly."],
          ].map(([t, d]) => (
            <div key={t} className="hud-panel rounded-xl p-5">
              <h3 className="font-bold text-cyan-300">{t}</h3>
              <p className="mt-2 text-sm text-zinc-400">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Top of the arena */}
      <section className="mt-10">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl font-bold text-white">Top of the Arena</h2>
          <Link href="/leaderboard" className="text-sm text-cyan-300 hover:underline">
            Full leaderboard →
          </Link>
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {top.map((r, i) => (
            <div key={r.id} className="hud-panel rounded-xl p-5">
              <div className="flex items-center justify-between">
                <span className="font-display text-2xl font-black text-white">#{i + 1}</span>
                <span className="rounded-full bg-white/10 px-2 py-0.5 text-xs text-zinc-300">{r.level}</span>
              </div>
              <div className="mt-3 flex items-center gap-3">
                <span
                  className="grid h-10 w-10 place-items-center rounded-full text-lg font-bold text-white"
                  style={{ background: r.color }}
                >
                  {r.name.charAt(0)}
                </span>
                <div>
                  <div className="font-bold text-white">{r.name}</div>
                  <div className="text-xs text-zinc-400">{r.college}</div>
                </div>
              </div>
              <div className="mt-3 text-sm text-zinc-300">
                <span className="font-display font-bold text-cyan-300">{r.elo}</span> Elo ·{" "}
                {r.wins}W – {r.losses}L · 🔥 {r.streak} streak
              </div>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
                <div className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-violet-500" style={{ width: `${Math.min(100, (r.elo / 2000) * 100)}%` }} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Modes + achievements teaser */}
      <section className="mt-10 grid gap-4 md:grid-cols-2">
        <div className="hud-panel rounded-xl p-5">
          <h2 className="font-display text-lg font-bold text-white">Game modes</h2>
          <ul className="mt-3 space-y-2 text-sm text-zinc-300">
            <li>⚔️ <b>1v1 Battle</b> — real-time, skill-matched</li>
            <li>🛡️ <b>Survival</b> — increasingly hard problems, last one standing</li>
            <li>⏱️ <b>Speed Coding</b> — most solves in a fixed time</li>
            <li>📅 <b>Daily Challenge</b> — one problem for the whole community</li>
            <li>🏫 <b>College Battle</b> — JECRC vs LNMIIT vs MNIT Jaipur</li>
            <li>👥 <b>Team Battle</b> — squads compete head-to-head</li>
          </ul>
        </div>
        <div className="hud-panel rounded-xl p-5">
          <h2 className="font-display text-lg font-bold text-white">Badges to chase</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {ACHIEVEMENTS.slice(0, 8).map((a) => (
              <span key={a.id} className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-zinc-200" title={a.description}>
                {a.icon} {a.name} · +{a.xp} XP
              </span>
            ))}
          </div>
          <p className="mt-3 text-sm text-zinc-400">
            {profile
              ? `Welcome back, ${profile.name} — ${profile.elo} Elo, ${profile.xp} XP.`
              : "Create a profile to start earning XP and unlocking badges."}
          </p>
          <Link href="/profile" className="mt-3 inline-block text-sm font-semibold text-cyan-300 hover:underline">
            {profile ? "View / edit profile →" : "Create your fighter profile →"}
          </Link>
        </div>
      </section>
    </div>
  );
}
