"use client";

import { useEffect, useMemo, useState } from "react";
import { COLLEGES, RIVALS } from "@/lib/data";
import { loadProfile, Profile } from "@/lib/store";

export default function LeaderboardPage() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [tab, setTab] = useState<"global" | "college">("global");

  useEffect(() => setProfile(loadProfile()), []);

  const global = useMemo(() => {
    const rows = RIVALS.map((r) => ({ name: r.name, college: r.college, elo: r.elo, wins: r.wins, losses: r.losses }));
    if (profile) rows.push({ name: `${profile.name} (you)`, college: profile.college, elo: profile.elo, wins: profile.wins, losses: profile.losses });
    return rows.sort((a, b) => b.elo - a.elo);
  }, [profile]);

  const collegeBoard = useMemo(() => {
    const map = new Map<string, { college: string; elo: number; members: number }>();
    for (const r of RIVALS) {
      const cur = map.get(r.college) || { college: r.college, elo: 0, members: 0 };
      cur.elo += r.elo;
      cur.members += 1;
      map.set(r.college, cur);
    }
    if (profile) {
      const cur = map.get(profile.college) || { college: profile.college, elo: 0, members: 0 };
      cur.elo += profile.elo;
      cur.members += 1;
      map.set(profile.college, cur);
    }
    return [...map.values()]
      .map((c) => ({ ...c, avg: Math.round(c.elo / c.members) }))
      .sort((a, b) => b.avg - a.avg);
  }, [profile]);

  return (
    <div>
      <h1 className="mt-6 font-display text-2xl font-bold text-white">Leaderboard</h1>
      <p className="text-sm text-zinc-400">Elo with K=32 · XP from battles and solves · College-vs-College averages.</p>

      <div className="mt-4 flex gap-2">
        <button onClick={() => setTab("global")} className={`rounded-full px-4 py-2 text-sm font-semibold ${tab === "global" ? "bg-gradient-to-r from-cyan-500 to-violet-600 text-white" : "border border-white/15 text-zinc-300"}`}>Global</button>
        <button onClick={() => setTab("college")} className={`rounded-full px-4 py-2 text-sm font-semibold ${tab === "college" ? "bg-gradient-to-r from-cyan-500 to-violet-600 text-white" : "border border-white/15 text-zinc-300"}`}>College vs College</button>
      </div>

      {tab === "global" ? (
        <div className="mt-4 overflow-hidden rounded-xl border border-white/10">
          <table className="w-full text-left text-sm">
            <thead><tr className="border-b border-white/10 bg-white/5 text-zinc-400">
              <th className="px-4 py-3">Rank</th><th className="px-4 py-3">Fighter</th><th className="hidden px-4 py-3 sm:table-cell">College</th><th className="px-4 py-3">W–L</th><th className="px-4 py-3">Elo</th>
            </tr></thead>
            <tbody>
              {global.map((r, i) => (
                <tr key={r.name} className={`border-b border-white/5 ${r.name.includes("(you)") ? "bg-cyan-400/10" : ""}`}>
                  <td className="px-4 py-3 font-display font-bold text-white">#{i + 1}</td>
                  <td className="px-4 py-3 font-semibold text-white">{r.name}</td>
                  <td className="hidden px-4 py-3 text-zinc-400 sm:table-cell">{r.college}</td>
                  <td className="px-4 py-3 text-zinc-400">{r.wins}–{r.losses}</td>
                  <td className="px-4 py-3 font-display font-bold text-cyan-300">{r.elo}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="mt-4 overflow-hidden rounded-xl border border-white/10">
          <table className="w-full text-left text-sm">
            <thead><tr className="border-b border-white/10 bg-white/5 text-zinc-400">
              <th className="px-4 py-3">Rank</th><th className="px-4 py-3">College</th><th className="px-4 py-3">Fighters</th><th className="px-4 py-3">Avg Elo</th>
            </tr></thead>
            <tbody>
              {collegeBoard.map((c, i) => (
                <tr key={c.college} className={`border-b border-white/5 ${profile?.college === c.college ? "bg-cyan-400/10" : ""}`}>
                  <td className="px-4 py-3 font-display font-bold text-white">#{i + 1}</td>
                  <td className="px-4 py-3 font-semibold text-white">{c.college}</td>
                  <td className="px-4 py-3 text-zinc-400">{c.members}</td>
                  <td className="px-4 py-3 font-display font-bold text-cyan-300">{c.avg}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="px-4 py-3 text-xs text-zinc-500">Colleges seeded: {COLLEGES.slice(0, 5).join(", ")} and more.</p>
        </div>
      )}
    </div>
  );
}
