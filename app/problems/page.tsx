"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { DIFF_COLOR, PROBLEMS, TOPICS } from "@/lib/data";
import { loadProfile, Profile } from "@/lib/store";

export default function ProblemsPage() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const [diff, setDiff] = useState("All");

  useEffect(() => setProfile(loadProfile()), []);

  const filtered = useMemo(
    () =>
      PROBLEMS.filter(
        (p) =>
          (cat === "All" || p.category === cat) &&
          (diff === "All" || p.difficulty === diff) &&
          p.title.toLowerCase().includes(q.toLowerCase())
      ),
    [q, cat, diff]
  );

  return (
    <div>
      <h1 className="mt-6 font-display text-2xl font-bold text-white">Problem Library</h1>
      <p className="text-sm text-zinc-400">{PROBLEMS.length} problems across 10 categories — the LeetCode-style problemset.</p>

      <div className="mt-5 flex flex-wrap gap-2">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search problems…"
          className="min-w-[200px] flex-1 rounded-lg border border-white/15 bg-black/40 px-3 py-2 text-white outline-none focus:border-cyan-400" />
        <select value={cat} onChange={(e) => setCat(e.target.value)} className="rounded-lg border border-white/15 bg-black/40 px-3 py-2 text-white outline-none">
          <option>All</option>
          {TOPICS.map((t) => <option key={t}>{t}</option>)}
        </select>
        <select value={diff} onChange={(e) => setDiff(e.target.value)} className="rounded-lg border border-white/15 bg-black/40 px-3 py-2 text-white outline-none">
          {["All", "Easy", "Medium", "Hard", "Expert"].map((d) => <option key={d}>{d}</option>)}
        </select>
      </div>

      <div className="mt-4 overflow-hidden rounded-xl border border-white/10">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-white/10 bg-white/5 text-zinc-400">
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Title</th>
              <th className="hidden px-4 py-3 font-medium sm:table-cell">Category</th>
              <th className="px-4 py-3 font-medium">Solves</th>
              <th className="px-4 py-3 font-medium">Difficulty</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p) => {
              const solved = profile?.solved.includes(p.id);
              return (
                <tr key={p.id} className="border-b border-white/5 hover:bg-white/5">
                  <td className="px-4 py-3">{solved ? "✅" : "○"}</td>
                  <td className="px-4 py-3">
                    <Link href={`/problems/${p.slug}`} className="font-semibold text-white hover:text-cyan-300">
                      {p.title}
                    </Link>
                  </td>
                  <td className="hidden px-4 py-3 text-zinc-400 sm:table-cell">{p.category}</td>
                  <td className="px-4 py-3 text-zinc-400">{p.solves.toLocaleString()}</td>
                  <td className={`px-4 py-3 font-semibold ${DIFF_COLOR[p.difficulty]}`}>{p.difficulty}</td>
                </tr>
              );
            })}
            {filtered.length === 0 && (
              <tr><td colSpan={5} className="px-4 py-6 text-center text-zinc-500">No problems match those filters.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
