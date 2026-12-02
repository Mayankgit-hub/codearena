"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { PROBLEMS, RIVALS, Rival, eloUpdate } from "@/lib/data";
import { evaluate } from "@/lib/evaluate";
import { addBattle, loadProfile, saveProfile, Profile } from "@/lib/store";

const Arena3D = dynamic(() => import("@/components/Arena3D"), {
  ssr: false,
  loading: () => (
    <div className="mt-3 flex h-40 items-center justify-center rounded-xl border border-cyan-400/20 bg-black/40 text-xs tracking-widest text-zinc-500">
      LOADING 3D COMBAT RAIL…
    </div>
  ),
});

type Phase = "pick" | "searching" | "countdown" | "fight" | "done";

function BattleInner() {
  const search = useSearchParams();
  const tier = search.get("tier") || "Intermediate";
  const [profile, setProfile] = useState<Profile | null>(null);
  const [phase, setPhase] = useState<Phase>("pick");
  const [rival, setRival] = useState<Rival | null>(null);
  const [problem, setProblem] = useState(PROBLEMS[1]);
  const [count, setCount] = useState(3);
  const [seconds, setSeconds] = useState(15 * 60);
  const [code, setCode] = useState("");
  const [rivalProgress, setRivalProgress] = useState(0);
  const [myProgress, setMyProgress] = useState(0);
  const [result, setResult] = useState<{ won: boolean; eloChange: number; xp: number } | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => setProfile(loadProfile()), []);

  const candidates = useMemo(() => {
    if (!profile) return RIVALS;
    if (tier === "Random") return RIVALS;
    const band: Record<string, [number, number]> = {
      Beginner: [800, 1150],
      Intermediate: [1150, 1450],
      Advanced: [1450, 1750],
      Expert: [1700, 2000],
    };
    const [lo, hi] = band[tier] || [800, 2000];
    const inBand = RIVALS.filter((r) => r.elo >= lo && r.elo <= hi);
    return inBand.length ? inBand : RIVALS;
  }, [profile, tier]);

  useEffect(() => {
    if (phase !== "fight") return;
    timerRef.current = setInterval(() => {
      setSeconds((s) => {
        if (s <= 1) {
          clearInterval(timerRef.current!);
          finish(false, true);
          return 0;
        }
        return s - 1;
      });
      setRivalProgress((p) => Math.min(95, p + Math.random() * 1.2));
    }, 1000);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  useEffect(() => {
    if (phase === "searching") {
      const t = setTimeout(() => {
        const pick = candidates[Math.floor(Math.random() * candidates.length)];
        const prob = PROBLEMS[Math.floor(Math.random() * PROBLEMS.length)];
        setRival(pick);
        setProblem(prob);
        setCode(prob.starter.python);
        setPhase("countdown");
      }, 1800);
      return () => clearTimeout(t);
    }
    if (phase === "countdown") {
      if (count === 0) { setPhase("fight"); return; }
      const t = setTimeout(() => setCount((c) => c - 1), 900);
      return () => clearTimeout(t);
    }
  }, [phase, count, candidates]);

  function findMatch() {
    if (!profile) return;
    setPhase("searching");
    setResult(null);
    setSeconds(15 * 60);
    setRivalProgress(0);
    setMyProgress(0);
  }

  function runCode() {
    const r = evaluate(problem, code);
    setMyProgress(Math.round((r.passed / Math.max(1, r.total)) * 100));
    alert(`Demo evaluator: ${r.verdict} — ${r.passed}/${r.total} visible test cases passed.`);
  }

  function finish(won: boolean, timeUp = false) {
    if (!profile || !rival || result) return;
    if (timerRef.current) clearInterval(timerRef.current);
    const [newElo] = eloUpdate(profile.elo, rival.elo, won);
    const eloChange = newElo - profile.elo;
    const xp = won ? 70 : 15;
    const updated: Profile = {
      ...profile,
      elo: newElo,
      xp: profile.xp + xp,
      wins: profile.wins + (won ? 1 : 0),
      losses: profile.losses + (won ? 0 : 1),
      streak: won ? profile.streak + 1 : 0,
    };
    saveProfile(updated);
    setProfile(updated);
    addBattle({
      id: `b-${Date.now()}`,
      rival: rival.name,
      problem: problem.title,
      result: won ? "win" : "loss",
      eloChange,
      xp,
      date: new Date().toISOString(),
    });
    setResult({ won, eloChange, xp });
    setPhase("done");
    if (timeUp) alert("Time up! The battle was settled on progress — the higher progress wins.");
  }

  function submitSolution() {
    const r = evaluate(problem, code);
    setMyProgress(100);
    finish(r.verdict === "Accepted" && rivalProgress < 100);
  }

  const mm = String(Math.floor(seconds / 60)).padStart(2, "0");
  const ss = String(seconds % 60).padStart(2, "0");

  if (!profile) {
    return (
      <div className="mt-10 text-center">
        <h1 className="font-display text-2xl font-bold text-white">Create a profile to battle</h1>
        <p className="mt-2 text-zinc-400">Matchmaking needs your skill level and starting Elo.</p>
        <Link href="/profile" className="mt-6 inline-block rounded-lg bg-gradient-to-r from-cyan-500 to-violet-600 px-6 py-3 font-bold text-white">Create profile →</Link>
      </div>
    );
  }

  return (
    <div>
      <h1 className="mt-6 font-display text-2xl font-bold text-white">⚔ 1v1 Battle</h1>
      <p className="text-sm text-zinc-400">Tier: <b className="text-white">{tier}</b> · You: {profile.elo} Elo · Demo rivals, demo evaluator — no code is executed.</p>

      {phase === "pick" && (
        <div className="hud-panel mt-6 rounded-xl p-8 text-center">
          <p className="text-zinc-300">Ready? You will face a skill-matched rival on a random problem. First correct solution wins — or the higher progress when the 15:00 clock runs out.</p>
          <button onClick={findMatch} className="mt-6 rounded-lg bg-gradient-to-r from-cyan-500 to-violet-600 px-8 py-3 font-bold text-white">Find Match</button>
          <div className="mt-6 flex flex-wrap justify-center gap-2 text-sm">
            {(["Beginner", "Intermediate", "Advanced", "Random"] as const).map((t) => (
              <Link key={t} href={`/battle?tier=${t}`} className={`rounded-full px-4 py-1.5 ${tier === t ? "bg-cyan-400/20 text-cyan-300 border border-cyan-400/50" : "border border-white/15 text-zinc-300"}`}>{t}</Link>
            ))}
          </div>
        </div>
      )}

      {phase === "searching" && (
        <div className="hud-panel mt-6 rounded-xl p-10 text-center">
          <div className="mx-auto h-16 w-16 animate-spin rounded-full border-4 border-cyan-400/30 border-t-cyan-400" />
          <p className="mt-4 font-display font-bold text-white">Searching for an opponent in your Elo band…</p>
          <p className="text-sm text-zinc-400">Matching on rating, experience and tier — beginners are kept away from experts.</p>
        </div>
      )}

      {phase === "countdown" && rival && (
        <div className="hud-panel mt-6 rounded-xl p-10 text-center">
          <div className="flex items-center justify-center gap-6">
            <div><div className="text-4xl">🧑‍💻</div><div className="mt-2 font-bold text-white">{profile.name}</div><div className="text-sm text-cyan-300">{profile.elo} Elo</div></div>
            <div className="font-display text-3xl font-black text-fuchsia-400">VS</div>
            <div><div className="text-4xl">🤖</div><div className="mt-2 font-bold text-white">{rival.name}</div><div className="text-sm text-rose-300">{rival.elo} Elo · {rival.college}</div></div>
          </div>
          <div className="mt-8 font-display text-7xl font-black text-cyan-300 glow-text">{count}</div>
          <p className="mt-2 text-zinc-400">Problem: <b className="text-white">{problem.title}</b></p>
        </div>
      )}

      {(phase === "fight" || phase === "done") && rival && (
        <div className="mt-6">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-panel px-4 py-3">
            <span className="font-display text-xl font-bold text-white">⏱ {mm}:{ss}</span>
            <span className="text-sm text-zinc-300">Problem: <b className="text-white">{problem.title}</b> · {problem.difficulty}</span>
            <button onClick={() => { if (timerRef.current) clearInterval(timerRef.current); setPhase("pick"); }} className="rounded-lg border border-rose-400/50 px-3 py-1.5 text-sm text-rose-300">Forfeit</button>
          </div>

          {/* 3D combat rail — live orbs track each fighter's progress */}
          <Arena3D variant="faceoff" myProgress={myProgress} rivalProgress={Math.round(rivalProgress)} className="mt-3 h-40 sm:h-48" />
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-cyan-400/30 bg-cyan-400/5 p-4">
              <div className="flex items-center gap-3">
                <span className="grid h-12 w-12 place-items-center rounded-full border-2 border-cyan-400 text-2xl">🌐</span>
                <div><div className="font-bold text-white">You — {profile.name}</div><div className="text-xs text-zinc-400">Progress {myProgress}%</div></div>
              </div>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10"><div className="h-full bg-cyan-400 transition-all" style={{ width: `${myProgress}%` }} /></div>
            </div>
            <div className="rounded-xl border border-rose-400/30 bg-rose-400/5 p-4">
              <div className="flex items-center gap-3">
                <span className="grid h-12 w-12 place-items-center rounded-full border-2 border-rose-400 text-2xl">🔴</span>
                <div><div className="font-bold text-white">{rival.name} — live</div><div className="text-xs text-zinc-400">Progress {Math.round(rivalProgress)}% · typing…</div></div>
              </div>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10"><div className="h-full bg-rose-400 transition-all" style={{ width: `${rivalProgress}%` }} /></div>
            </div>
          </div>

          <div className="mt-3 grid gap-4 lg:grid-cols-2">
            <div className="hud-panel rounded-xl p-5">
              <h2 className="font-bold text-white">{problem.title}</h2>
              <p className="mt-2 text-sm text-zinc-300">{problem.statement}</p>
              {problem.examples.map((ex, i) => (
                <pre key={i} className="mt-3 whitespace-pre-wrap rounded-lg bg-black/40 p-3 text-xs text-zinc-300">Input: {ex.input}{"\n"}Output: {ex.output}</pre>
              ))}
            </div>
            <div>
              <textarea value={code} onChange={(e) => setCode(e.target.value)} spellCheck={false}
                className="h-64 w-full rounded-t-xl border border-white/10 bg-[#0a0a12] p-4 font-mono text-sm text-zinc-100 outline-none" />
              <div className="flex gap-2 rounded-b-xl border border-white/10 bg-panel px-4 py-3">
                <button onClick={runCode} className="rounded-lg bg-zinc-700 px-5 py-2 font-semibold text-white">▶ Run</button>
                <button onClick={submitSolution} className="rounded-lg bg-emerald-600 px-5 py-2 font-semibold text-white">✓ Submit &amp; Finish</button>
                <span className="ml-auto self-center text-xs text-zinc-500">Demo evaluator</span>
              </div>
            </div>
          </div>

          {phase === "done" && result && (
            <div className="hud-panel mt-4 rounded-xl p-6 text-center">
              <h2 className={`font-display text-3xl font-black ${result.won ? "text-emerald-400" : "text-rose-400"}`}>
                {result.won ? "🏆 YOU WIN!" : "💥 You lost this one"}
              </h2>
              <p className="mt-2 text-zinc-300">
                Elo {result.eloChange > 0 ? "+" : ""}{result.eloChange} (now {profile.elo}) · +{result.xp} XP
                {result.won && profile.wins === 1 ? " · 🎖 First Blood badge unlocked!" : ""}
              </p>
              <div className="mt-4 flex justify-center gap-2">
                <button onClick={() => { setPhase("pick"); setResult(null); }} className="rounded-lg bg-gradient-to-r from-cyan-500 to-violet-600 px-5 py-2 font-bold text-white">Battle again</button>
                <Link href="/leaderboard" className="rounded-lg border border-white/20 px-5 py-2 font-bold text-white">Leaderboard</Link>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function BattlePage() {
  return (
    <Suspense fallback={<div className="mt-10 text-zinc-400">Loading battle…</div>}>
      <BattleInner />
    </Suspense>
  );
}
