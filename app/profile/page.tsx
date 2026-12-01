"use client";

import { useEffect, useState } from "react";
import { COLLEGES, LANGUAGES, TOPICS, SkillLevel } from "@/lib/data";
import { createProfile, loadProfile, Profile } from "@/lib/store";

const LEVELS: SkillLevel[] = ["Beginner", "Intermediate", "Advanced", "Expert"];

export default function ProfilePage() {
  const [existing, setExisting] = useState<Profile | null>(null);
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [college, setCollege] = useState(COLLEGES[0]);
  const [level, setLevel] = useState<SkillLevel>("Intermediate");
  const [languages, setLanguages] = useState<string[]>(["Python"]);
  const [topics, setTopics] = useState<string[]>(["Arrays"]);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const p = loadProfile();
    if (p) {
      setExisting(p);
      setName(p.name);
      setUsername(p.username);
      setCollege(p.college);
      setLevel(p.level);
      setLanguages(p.languages);
      setTopics(p.topics);
    }
  }, []);

  function toggle(list: string[], set: (v: string[]) => void, v: string) {
    set(list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !username.trim()) return;
    const p = createProfile({
      name: name.trim(),
      username: username.trim().replace(/\s+/g, "_"),
      college,
      level,
      languages: languages.length ? languages : ["Python"],
      topics: topics.length ? topics : ["Arrays"],
    });
    setExisting(p);
    setSaved(true);
  }

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="mt-6 font-display text-2xl font-bold text-white">
        {existing ? "Your fighter profile" : "Create your fighter profile"}
      </h1>
      <p className="mt-1 text-sm text-zinc-400">
        Your starting Elo depends on your skill level: Beginner 1000 · Intermediate 1250 · Advanced 1500 · Expert 1750.
      </p>

      {saved && (
        <div className="mt-4 rounded-lg border border-emerald-400/40 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-300">
          Profile saved! Head to the dashboard to find your first match.
        </div>
      )}
      {existing && (
        <div className="mt-4 grid grid-cols-2 gap-3 text-center sm:grid-cols-4">
          {[
            ["Elo", String(existing.elo)],
            ["XP", String(existing.xp)],
            ["Wins", String(existing.wins)],
            ["Solved", String(existing.solved.length)],
          ].map(([label, v]) => (
            <div key={label} className="hud-panel rounded-lg px-3 py-3">
              <div className="font-display text-xl font-bold text-white">{v}</div>
              <div className="text-xs text-zinc-400">{label}</div>
            </div>
          ))}
        </div>
      )}

      <form onSubmit={submit} className="hud-panel mt-6 space-y-5 rounded-xl p-6">
        <div>
          <label className="text-sm font-semibold text-zinc-300">Full name</label>
          <input value={name} onChange={(e) => setName(e.target.value)} required
            className="mt-1 w-full rounded-lg border border-white/15 bg-black/40 px-3 py-2 text-white outline-none focus:border-cyan-400"
            placeholder="e.g. Mayank Sharma" />
        </div>
        <div>
          <label className="text-sm font-semibold text-zinc-300">Username</label>
          <input value={username} onChange={(e) => setUsername(e.target.value)} required
            className="mt-1 w-full rounded-lg border border-white/15 bg-black/40 px-3 py-2 text-white outline-none focus:border-cyan-400"
            placeholder="e.g. mayank_codes" />
        </div>
        <div>
          <label className="text-sm font-semibold text-zinc-300">College / University</label>
          <select value={college} onChange={(e) => setCollege(e.target.value)}
            className="mt-1 w-full rounded-lg border border-white/15 bg-black/40 px-3 py-2 text-white outline-none">
            {COLLEGES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label className="text-sm font-semibold text-zinc-300">Skill level</label>
          <div className="mt-2 flex flex-wrap gap-2">
            {LEVELS.map((l) => (
              <button type="button" key={l} onClick={() => setLevel(l)}
                className={`rounded-full px-4 py-2 text-sm font-semibold ${level === l ? "bg-gradient-to-r from-cyan-500 to-violet-600 text-white" : "border border-white/15 text-zinc-300"}`}>
                {l}
              </button>
            ))}
          </div>
        </div>
        <div>
          <label className="text-sm font-semibold text-zinc-300">Languages you know</label>
          <div className="mt-2 flex flex-wrap gap-2">
            {LANGUAGES.map((l) => (
              <button type="button" key={l} onClick={() => toggle(languages, setLanguages, l)}
                className={`rounded-full px-3 py-1.5 text-sm ${languages.includes(l) ? "bg-cyan-400/20 text-cyan-300 border border-cyan-400/50" : "border border-white/15 text-zinc-300"}`}>
                {l}
              </button>
            ))}
          </div>
        </div>
        <div>
          <label className="text-sm font-semibold text-zinc-300">Preferred topics</label>
          <div className="mt-2 flex flex-wrap gap-2">
            {TOPICS.map((t) => (
              <button type="button" key={t} onClick={() => toggle(topics, setTopics, t)}
                className={`rounded-full px-3 py-1.5 text-sm ${topics.includes(t) ? "bg-violet-400/20 text-violet-300 border border-violet-400/50" : "border border-white/15 text-zinc-300"}`}>
                {t}
              </button>
            ))}
          </div>
        </div>
        <button type="submit" className="w-full rounded-lg bg-gradient-to-r from-cyan-500 to-violet-600 py-3 font-bold text-white">
          {existing ? "Save profile" : "Enter the Arena →"}
        </button>
      </form>
    </div>
  );
}
