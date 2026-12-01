"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { PROBLEMS, RIVALS, ACHIEVEMENTS } from "@/lib/data";
import { loadBattles, loadProfile, Profile, BattleRecord } from "@/lib/store";

export default function Dashboard() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [battles, setBattles] = useState<BattleRecord[]>([]);

  useEffect(() => {
    setProfile(loadProfile());
    setBattles(loadBattles());
  }, []);

  if (!profile) {
    return (
      <div className="mt-10 text-center">
        <h1 className="font-display text-2xl font-bold text-white">No fighter profile yet</h1>
        <p className="mt-2 text-zinc-400">Create a profile to unlock your dashboard, Elo and battles.</p>
        <Link href="/profile" className="mt-6 inline-block rounded-lg bg-gradient-to-r from-cyan-500 to-violet-600 px-6 py-3 font-bold text-white">
          Create profile →
        </Link>
      </div>
    );
  }

  const daily = PROBLEMS[new Date().getDate() % PROBLEMS.length];
  const near = [...RIVALS]
    .filter((r) => Math.abs(r.elo - profile.elo) <= 250)
    .sort((a, b) => Math.abs(a.elo - profile.elo) - Math.abs(b.elo - profile.elo))
    .slice(0, 4);
  const top3 = [...RIVALS].sort((a, b) => b.elo - a.elo).slice(0, 3);
  const unlocked = ACHIEVEMENTS.filter((a) =>
    (a.id === "first-solve" && profile.solved.length >= 1) ||
    (a.id === "first-blood" && profile.wins >= 1)
  );

  return (
    <div>
      <h1 className="mt-6 font-display text-2xl font-bold text-white">
        Welcome back, <span className="text-cyan-300">{profile.name}</span>
      </h1>
      <p className="text-sm text-zinc-400">{profile.college} · {profile.level} · {profile.languages.join(", ")}</p>

      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          ["Elo rating", String(profile.elo)],
          ["XP", String(profile.xp)],
          ["Wins", `${profile.wins}W – ${profile.losses}L`],
          ["Problems solved", String(profile.solved.length)],
        ].map(([label, v]) => (
          <div key={label} className="hud-panel rounded-xl px-4 py-4 text-center">
            <div className="font-display text-2xl font-bold text-white">{v}</div>
            <div className="text-xs text-zinc-400">{label}</div>
          </div>
        ))}
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        {/* Find match */}
        <div className="arena-grid hud-panel relative overflow-hidden rounded-xl p-6 lg:col-span-2">
          <h2 className="font-display text-lg font-bold text-white">⚔ Find Match</h2>
          <p className="mt-1 text-sm text-zinc-400">
            Skill-based matchmaking pairs you with a rival in your Elo band. Beginners never face experts — unless you pick Random.
          </p>
          <div className="mt-4 flex items-center gap-2">
            <span className="text-sm text-zinc-300">Fighters near your Elo:</span>
            <div className="flex -space-x-2">
              {near.map((r) => (
                <span key={r.id} title={`${r.name} · ${r.elo}`} className="grid h-8 w-8 place-items-center rounded-full border-2 border-void text-xs font-bold text-white" style={{ background: r.color }}>
                  {r.name.charAt(0)}
                </span>
              ))}
              {near.length === 0 && <span className="text-sm text-zinc-500">No one within 250 Elo right now — try Random.</span>}
            </div>
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            {(["Beginner", "Intermediate", "Advanced", "Random"] as const).map((t) => (
              <Link key={t} href={`/battle?tier=${t}`} className="rounded-lg bg-gradient-to-r from-cyan-500 to-violet-600 px-4 py-2 text-sm font-bold text-white">
                {t} battle
              </Link>
            ))}
          </div>
          {/* 3D-ish arena core visual (CSS) */}
          <div className="mt-6 flex items-center justify-center gap-6 rounded-lg border border-white/10 bg-black/40 py-6">
            <div className="animate-spin-slow grid h-20 w-20 place-items-center rounded-full border-2 border-cyan-400/60 text-3xl">🌐</div>
            <div className="text-center text-sm text-zinc-400">
              <div className="font-display font-bold text-white">ARENA CORE · 3D</div>
              <div>Wireframe sphere · orbit rings · polar grid</div>
              <div className="text-cyan-300">Your orb brightens as tests pass</div>
            </div>
            <div className="animate-floaty grid h-20 w-20 place-items-center rounded-full border-2 border-rose-400/60 text-3xl">🔴</div>
          </div>
        </div>

        {/* Daily challenge */}
        <div className="hud-panel rounded-xl p-6">
          <h2 className="font-display text-lg font-bold text-white">📅 Daily Challenge</h2>
          <p className="mt-2 font-bold text-white">{daily.title}</p>
          <p className="text-sm text-zinc-400">{daily.category} · <span className="font-semibold">{daily.difficulty}</span> · +20 XP</p>
          <p className="mt-2 text-sm text-zinc-400">{profile.solved.includes(daily.id) ? "✅ Solved — nice work!" : "Not solved yet today."}</p>
          <Link href={`/problems/${daily.slug}`} className="mt-4 inline-block rounded-lg border border-cyan-400/50 px-4 py-2 text-sm font-bold text-cyan-300">
            Solve today&apos;s problem →
          </Link>
        </div>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        {/* Top of arena */}
        <div className="hud-panel rounded-xl p-6">
          <h2 className="font-display text-lg font-bold text-white">🏆 Top of the Arena</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {top3.map((r, i) => (
              <li key={r.id} className="flex items-center justify-between">
                <span className="text-zinc-300">#{i + 1} {r.name}</span>
                <span className="font-display font-bold text-cyan-300">{r.elo}</span>
              </li>
            ))}
          </ul>
          <Link href="/leaderboard" className="mt-3 inline-block text-sm text-cyan-300 hover:underline">Full leaderboard →</Link>
        </div>

        {/* Achievements */}
        <div className="hud-panel rounded-xl p-6">
          <h2 className="font-display text-lg font-bold text-white">🎖 Achievements</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {ACHIEVEMENTS.slice(0, 6).map((a) => {
              const got = unlocked.some((u) => u.id === a.id);
              return (
                <span key={a.id} title={a.description} className={`rounded-full border px-3 py-1 text-xs ${got ? "border-emerald-400/50 bg-emerald-400/10 text-emerald-300" : "border-white/15 text-zinc-400"}`}>
                  {a.icon} {a.name}{got ? " ✓" : ""}
                </span>
              );
            })}
          </div>
          <p className="mt-3 text-sm text-zinc-400">{unlocked.length} of {ACHIEVEMENTS.length} unlocked so far.</p>
        </div>

        {/* Battle history */}
        <div className="hud-panel rounded-xl p-6">
          <h2 className="font-display text-lg font-bold text-white">📜 Battle history</h2>
          {battles.length === 0 ? (
            <p className="mt-3 text-sm text-zinc-400">No battles yet. Your first win earns the First Blood badge.</p>
          ) : (
            <ul className="mt-3 space-y-2 text-sm">
              {battles.slice(0, 5).map((b) => (
                <li key={b.id} className="flex justify-between">
                  <span className="text-zinc-300">vs {b.rival} · {b.problem}</span>
                  <span className={b.result === "win" ? "text-emerald-400" : "text-rose-400"}>
                    {b.result === "win" ? "WIN" : "LOSS"} {b.eloChange > 0 ? "+" : ""}{b.eloChange}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
