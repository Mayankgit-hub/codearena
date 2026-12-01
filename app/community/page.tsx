"use client";

import { useState } from "react";
import Link from "next/link";
import { POSTS, RIVALS } from "@/lib/data";

export default function CommunityPage() {
  const [posts, setPosts] = useState(POSTS.map((p) => ({ ...p, liked: false })));
  const [q, setQ] = useState("");
  const [draft, setDraft] = useState("");

  const filtered = RIVALS.filter((r) => r.name.toLowerCase().includes(q.toLowerCase()));

  function post() {
    if (!draft.trim()) return;
    setPosts([{ id: `post-${Date.now()}`, author: "You", college: "Your college", elo: 1250, time: "just now", text: draft.trim(), likes: 0, liked: false }, ...posts]);
    setDraft("");
  }

  return (
    <div>
      <h1 className="mt-6 font-display text-2xl font-bold text-white">Community</h1>
      <p className="text-sm text-zinc-400">Find coding partners, follow rivals, challenge them directly and share wins.</p>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="hud-panel rounded-xl p-4">
            <textarea value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Share an achievement, ask a question, or call out a rival…"
              className="w-full resize-none rounded-lg border border-white/15 bg-black/40 p-3 text-white outline-none focus:border-cyan-400" rows={3} />
            <button onClick={post} className="mt-2 rounded-lg bg-gradient-to-r from-cyan-500 to-violet-600 px-4 py-2 text-sm font-bold text-white">Post</button>
          </div>
          <div className="mt-4 space-y-3">
            {posts.map((p) => (
              <article key={p.id} className="hud-panel rounded-xl p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-bold text-white">{p.author}</span>
                    <span className="ml-2 text-xs text-zinc-400">{p.college} · {p.elo} Elo · {p.time}</span>
                  </div>
                  <button
                    onClick={() => setPosts(posts.map((x) => x.id === p.id ? { ...x, liked: !x.liked, likes: x.likes + (x.liked ? -1 : 1) } : x))}
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${p.liked ? "bg-rose-400/20 text-rose-300" : "border border-white/15 text-zinc-300"}`}>
                    ♥ {p.likes}
                  </button>
                </div>
                <p className="mt-2 text-sm text-zinc-200">{p.text}</p>
              </article>
            ))}
          </div>
        </div>

        <div>
          <div className="hud-panel rounded-xl p-5">
            <h2 className="font-display font-bold text-white">Search students</h2>
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name…"
              className="mt-3 w-full rounded-lg border border-white/15 bg-black/40 px-3 py-2 text-white outline-none focus:border-cyan-400" />
            <ul className="mt-3 space-y-2 text-sm">
              {filtered.map((r) => (
                <li key={r.id} className="flex items-center justify-between">
                  <span className="text-zinc-200">{r.name} <span className="text-zinc-500">· {r.elo}</span></span>
                  <Link href={`/battle?tier=${r.level}`} className="rounded-full border border-cyan-400/50 px-3 py-1 text-xs font-semibold text-cyan-300">Challenge</Link>
                </li>
              ))}
              {filtered.length === 0 && <li className="text-zinc-500">No students match that name.</li>}
            </ul>
          </div>
          <div className="hud-panel mt-4 rounded-xl p-5 text-sm text-zinc-400">
            <h2 className="font-display font-bold text-white">Study groups</h2>
            <ul className="mt-2 space-y-1">
              <li>📚 Jaipur DP Grind — 24 members</li>
              <li>🧠 Graph Theory Club — 18 members</li>
              <li>⚡ Speed Coders — 31 members</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
