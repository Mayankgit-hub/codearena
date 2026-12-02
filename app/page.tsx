"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { PROBLEMS, RIVALS, ACHIEVEMENTS, DIFF_COLOR } from "@/lib/data";
import { loadProfile, Profile } from "@/lib/store";

const Arena3D = dynamic(() => import("@/components/Arena3D"), {
  ssr: false,
  loading: () => (
    <div className="mb-3 flex h-56 items-center justify-center rounded-xl border border-cyan-400/20 bg-black/40 text-xs tracking-widest text-zinc-500 sm:h-64">
      LOADING ARENA CORE…
    </div>
  ),
});

export default function Home() {
  const [profile, setProfile] = useState<Profile | null>(null);
  useEffect(() => setProfile(loadProfile()), []);

  const top = [...RIVALS].sort((a, b) => b.elo - a.elo).slice(0, 3);
  const [champ, runnerUp] = top;
  const categories = [...new Set(PROBLEMS.map((p) => p.category))];
  const totalSolves = PROBLEMS.reduce((s, p) => s + p.solves, 0);
  const featured = [...PROBLEMS].sort((a, b) => b.solves - a.solves).slice(0, 3);
  const daily = PROBLEMS[new Date().getDate() % PROBLEMS.length];
  const stats = [
    { n: String(PROBLEMS.length), label: "problems in the arena", accent: "text-cyan-300" },
    { n: String(RIVALS.length), label: "ranked demo rivals", accent: "text-violet-300" },
    { n: String(categories.length), label: "DSA categories", accent: "text-fuchsia-300" },
    { n: totalSolves.toLocaleString("en-IN"), label: "total arena solves", accent: "text-emerald-300" },
  ];

  return (
    <div className="min-w-0">
      {/* HUD bar */}
      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 rounded-xl border border-cyan-400/25 bg-panel/90 px-4 py-2.5 text-xs text-zinc-400">
        <span className="flex items-center gap-2 font-semibold text-emerald-400">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          SYS.ONLINE
        </span>
        <span><span className="text-cyan-300">{PROBLEMS.length}</span> problems</span>
        <span><span className="text-violet-300">{RIVALS.length}</span> ranked rivals</span>
        <span><span className="text-fuchsia-300">{categories.length}</span> categories</span>
        <span className="ml-auto hidden text-zinc-500 sm:inline">
          {profile ? `Welcome back, ${profile.name} · ${profile.elo} Elo` : "Daily challenge resets at midnight"}
        </span>
      </div>

      {/* Hero — two-column, premium */}
      <section className="relative mt-4 overflow-hidden rounded-3xl border border-white/10 bg-panel">
        <div className="pointer-events-none absolute inset-0 arena-grid" />
        <div className="pointer-events-none absolute -top-32 left-1/4 h-72 w-72 rounded-full bg-cyan-500/25 blur-[100px]" />
        <div className="pointer-events-none absolute -bottom-32 right-0 h-72 w-72 rounded-full bg-fuchsia-600/25 blur-[100px]" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/70 to-transparent" />

        <div className="relative grid gap-10 px-5 py-10 sm:px-8 sm:py-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:px-12 lg:py-16">
          {/* Left: copy */}
          <div className="min-w-0">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-semibold tracking-widest text-zinc-300">
              <span className="text-cyan-300">● LIVE 1V1 ARENA</span>
              <span className="text-zinc-600">|</span>
              <span>SKILL-BASED MATCHMAKING</span>
              <span className="text-zinc-600">|</span>
              <span className="text-fuchsia-300">ELO · XP · BADGES</span>
            </div>

            <h1 className="mt-6 font-display text-[2.6rem] font-black leading-[0.95] tracking-tight text-white sm:text-7xl lg:text-[4.4rem]">
              <span className="glow-text block text-cyan-300">CODE.</span>
              <span
                className="block text-transparent"
                style={{ WebkitTextStroke: "2px #a78bfa" }}
              >
                COMPETE.
              </span>
              <span className="block bg-gradient-to-r from-fuchsia-400 via-violet-400 to-cyan-300 bg-clip-text text-transparent">
                DOMINATE.
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg">
              The competitive coding arena for students. Battle a rival at your skill
              level on the same problem, same 15-minute clock — win Elo, earn XP and
              badges, and put your college on top.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href={profile ? "/battle" : "/profile"}
                className="animate-pulse-ring rounded-xl bg-gradient-to-r from-cyan-500 via-violet-600 to-fuchsia-500 px-6 py-3.5 text-sm font-bold text-white shadow-[0_10px_40px_rgba(139,92,246,0.45)] transition hover:brightness-110 sm:text-base"
              >
                ⚔ Find a Match
              </Link>
              <Link
                href="/problems"
                className="rounded-xl border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-bold text-white backdrop-blur transition hover:border-cyan-400/50 hover:bg-white/10 sm:text-base"
              >
                Browse Problems →
              </Link>
            </div>

            <p className="mt-4 text-xs text-zinc-500">
              {profile
                ? `Signed in as ${profile.username} — ${profile.elo} Elo · ${profile.xp} XP · ${profile.wins}W–${profile.losses}L`
                : "Free to play · No real code execution — demo evaluator only · Create a profile to start"}
            </p>

            {/* Real stats */}
            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label} className="hud-panel rounded-xl px-4 py-3">
                  <div className={`font-display text-xl font-bold sm:text-2xl ${s.accent}`}>{s.n}</div>
                  <div className="mt-0.5 text-[11px] leading-tight text-zinc-400">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: 3D arena + 1v1 face-off card */}
          <div className="perspective-3d min-w-0">
            <Arena3D className="mb-3 h-56 sm:h-64" />
            <div className="card-3d relative overflow-hidden rounded-2xl border border-white/15 bg-black/40 p-5 shadow-[0_0_80px_rgba(34,211,238,0.15)] backdrop-blur sm:p-6">
              <div className="flex items-center justify-between text-[11px] font-semibold tracking-widest text-zinc-400">
                <span className="flex items-center gap-2">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" /> NEXT BATTLE · LIVE
                </span>
                <span className="rounded-full border border-fuchsia-400/40 px-2 py-0.5 text-fuchsia-300">15:00 CLOCK</span>
              </div>

              <div className="mt-5 flex items-center justify-between gap-2">
                {[
                  { r: champ },
                  { r: runnerUp },
                ].map(({ r }, idx) => (
                  <div key={r.id} className="contents">
                    {idx === 1 && (
                      <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-fuchsia-400/60 bg-fuchsia-500/20 font-display text-sm font-black text-fuchsia-200 shadow-[0_0_30px_rgba(217,70,239,0.4)]">
                        VS
                      </div>
                    )}
                    <div className="flex min-w-0 flex-1 flex-col items-center text-center">
                      <span
                        className="grid h-16 w-16 place-items-center rounded-full border-2 border-white/20 text-2xl font-black text-white shadow-lg sm:h-20 sm:w-20"
                        style={{ background: r.color }}
                      >
                        {r.name.charAt(0)}
                      </span>
                      <div className="mt-2 w-full truncate font-bold text-white">{r.name}</div>
                      <div className="w-full truncate text-xs text-zinc-400">{r.college}</div>
                      <div className="mt-1 font-display text-lg font-bold text-cyan-300">{r.elo} <span className="text-[10px] text-zinc-500">ELO</span></div>
                      <div className="mt-1 text-xs text-zinc-400">{r.wins}W – {r.losses}L · 🔥 {r.streak}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Elo bars */}
              <div className="mt-5 space-y-2">
                {[champ, runnerUp].map((r, i) => (
                  <div key={r.id} className="flex items-center gap-2 text-xs">
                    <span className="w-20 truncate text-zinc-400">{i === 0 ? "Champ" : "Challenger"}</span>
                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/10">
                      <div
                        className={`h-full rounded-full ${i === 0 ? "bg-gradient-to-r from-rose-400 to-fuchsia-500" : "bg-gradient-to-r from-cyan-400 to-violet-500"}`}
                        style={{ width: `${Math.min(100, (r.elo / 2000) * 100)}%` }}
                      />
                    </div>
                    <span className="w-10 text-right font-semibold text-white">{r.elo}</span>
                  </div>
                ))}
              </div>

              <div className="mt-5 rounded-xl border border-white/10 bg-white/[0.03] p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold tracking-widest text-zinc-400">PROBLEM OF THE DAY</span>
                  <span className={`text-xs font-bold ${DIFF_COLOR[daily.difficulty]}`}>{daily.difficulty}</span>
                </div>
                <Link href={`/problems/${daily.slug}`} className="mt-1 block truncate font-bold text-white hover:text-cyan-300">
                  {daily.title} →
                </Link>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-zinc-400">{daily.statement}</p>
              </div>

              <Link
                href="/battle"
                className="mt-4 block rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 px-4 py-3 text-center text-sm font-bold text-white transition hover:brightness-110"
              >
                Challenge a rival now →
              </Link>
            </div>

            <div className="mt-3 flex flex-wrap gap-2 text-[11px] font-semibold">
              <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-cyan-300">+70 XP per battle win</span>
              <span className="rounded-full border border-violet-400/30 bg-violet-400/10 px-3 py-1 text-violet-300">Elo K=32</span>
              <span className="rounded-full border border-fuchsia-400/30 bg-fuchsia-400/10 px-3 py-1 text-fuchsia-300">{ACHIEVEMENTS.length} badges to unlock</span>
            </div>
          </div>
        </div>
      </section>

      {/* Ticker */}
      <div className="mt-4 overflow-hidden rounded-xl border border-white/10 bg-panel py-2.5">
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

      {/* Featured problems */}
      <section className="mt-10">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-xl font-bold text-white sm:text-2xl">Most-solved in the arena</h2>
          <Link href="/problems" className="text-sm font-semibold text-cyan-300 hover:underline">
            All {PROBLEMS.length} problems →
          </Link>
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {featured.map((p) => (
            <Link key={p.id} href={`/problems/${p.slug}`} className="card-3d hud-panel group rounded-xl p-5 transition hover:border-cyan-400/50">
              <div className="flex items-center justify-between gap-2">
                <span className={`text-xs font-bold ${DIFF_COLOR[p.difficulty]}`}>{p.difficulty}</span>
                <span className="rounded-full bg-white/10 px-2 py-0.5 text-[11px] text-zinc-300">{p.category}</span>
              </div>
              <h3 className="mt-3 font-bold text-white group-hover:text-cyan-300">{p.title}</h3>
              <p className="mt-1 line-clamp-2 text-sm text-zinc-400">{p.statement}</p>
              <div className="mt-3 text-xs text-zinc-500">{p.solves.toLocaleString("en-IN")} solves · {p.acceptance}% acceptance</div>
            </Link>
          ))}
        </div>
      </section>

      {/* How a battle works */}
      <section className="mt-12">
        <h2 className="font-display text-xl font-bold text-white sm:text-2xl">How a battle works</h2>
        <p className="mt-1 text-sm text-zinc-400">Three steps. Fifteen minutes. One winner.</p>
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          {[
            ["01", "Find Match", "Pick your tier — Beginner, Intermediate, Advanced or Random. We pair you with a rival in your Elo band."],
            ["02", "Code Live", "Same problem, same 15-minute clock. Your progress climbs as your tests pass; theirs tracks them."],
            ["03", "Win Elo & XP", "First correct solution wins. Elo updates with K=32, XP and badges are awarded instantly."],
          ].map(([n, t, d]) => (
            <div key={t} className="hud-panel relative overflow-hidden rounded-xl p-5">
              <span className="font-display text-4xl font-black text-white/10">{n}</span>
              <h3 className="mt-1 font-bold text-cyan-300">{t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Top of the arena */}
      <section className="mt-12">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl font-bold text-white sm:text-2xl">Top of the Arena</h2>
          <Link href="/leaderboard" className="text-sm font-semibold text-cyan-300 hover:underline">
            Full leaderboard →
          </Link>
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {top.map((r, i) => (
            <div key={r.id} className={`card-3d hud-panel rounded-xl p-5 ${i === 0 ? "border-amber-400/40" : ""}`}>
              <div className="flex items-center justify-between">
                <span className={`font-display text-2xl font-black ${i === 0 ? "text-amber-300" : i === 1 ? "text-zinc-200" : "text-amber-600"}`}>
                  #{i + 1}
                </span>
                <span className="rounded-full bg-white/10 px-2 py-0.5 text-xs text-zinc-300">{r.level}</span>
              </div>
              <div className="mt-3 flex items-center gap-3">
                <span
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-lg font-bold text-white"
                  style={{ background: r.color }}
                >
                  {r.name.charAt(0)}
                </span>
                <div className="min-w-0">
                  <div className="truncate font-bold text-white">{r.name}</div>
                  <div className="truncate text-xs text-zinc-400">{r.college}</div>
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
      <section className="mt-12 grid gap-4 md:grid-cols-2">
        <div className="hud-panel rounded-xl p-5 sm:p-6">
          <h2 className="font-display text-lg font-bold text-white">Game modes</h2>
          <ul className="mt-3 space-y-2.5 text-sm text-zinc-300">
            <li>⚔️ <b>1v1 Battle</b> — real-time, skill-matched</li>
            <li>🛡️ <b>Survival</b> — increasingly hard problems, last one standing</li>
            <li>⏱️ <b>Speed Coding</b> — most solves in a fixed time</li>
            <li>📅 <b>Daily Challenge</b> — one problem for the whole community</li>
            <li>🏫 <b>College Battle</b> — JECRC vs LNMIIT vs MNIT Jaipur</li>
            <li>👥 <b>Team Battle</b> — squads compete head-to-head</li>
          </ul>
          <Link href="/battle" className="mt-4 inline-block text-sm font-semibold text-cyan-300 hover:underline">
            Start a battle →
          </Link>
        </div>
        <div className="hud-panel rounded-xl p-5 sm:p-6">
          <h2 className="font-display text-lg font-bold text-white">Badges to chase</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {ACHIEVEMENTS.slice(0, 8).map((a) => (
              <span key={a.id} className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-zinc-200" title={a.description}>
                {a.icon} {a.name} · +{a.xp} XP
              </span>
            ))}
          </div>
          <p className="mt-4 text-sm text-zinc-400">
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
