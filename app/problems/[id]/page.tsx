"use client";

import { notFound } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { DIFF_COLOR, PROBLEMS } from "@/lib/data";
import { evaluate, EvalResult } from "@/lib/evaluate";
import { addSubmission, loadProfile, saveProfile, Profile } from "@/lib/store";

type Lang = "python" | "cpp" | "java" | "javascript";
const LANGS: { key: Lang; label: string }[] = [
  { key: "python", label: "Python" },
  { key: "cpp", label: "C++" },
  { key: "java", label: "Java" },
  { key: "javascript", label: "JavaScript" },
];

export default function ProblemPage({ params }: { params: { id: string } }) {
  const problem = useMemo(() => PROBLEMS.find((p) => p.slug === params.id), [params.id]);
  const [lang, setLang] = useState<Lang>("python");
  const [code, setCode] = useState("");
  const [tab, setTab] = useState<"desc" | "submissions">("desc");
  const [result, setResult] = useState<EvalResult | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [profile, setProfile] = useState<Profile | null>(null);

  useEffect(() => setProfile(loadProfile()), []);
  useEffect(() => {
    if (problem) setCode(problem.starter[lang]);
    setResult(null);
    setSubmitted(false);
  }, [problem, lang]);

  if (!problem) notFound();

  function run() {
    if (!problem) return;
    setResult(evaluate(problem, code));
  }

  function submit() {
    if (!problem) return;
    const r = evaluate(problem, code);
    setResult(r);
    setSubmitted(true);
    addSubmission({ problemId: problem.id, language: lang, verdict: r.verdict, date: new Date().toISOString() });
    if (r.verdict === "Accepted" && profile && !profile.solved.includes(problem.id)) {
      const updated: Profile = {
        ...profile,
        solved: [...profile.solved, problem.id],
        xp: profile.xp + 20,
        streak: profile.streak,
      };
      saveProfile(updated);
      setProfile(updated);
    }
  }

  const solved = profile?.solved.includes(problem.id);

  return (
    <div className="mt-6 grid gap-4 lg:grid-cols-2">
      {/* Left: description (LeetCode-style tabs) */}
      <div>
        <div className="flex gap-2 text-sm">
          <button onClick={() => setTab("desc")} className={`rounded-t-lg px-4 py-2 font-semibold ${tab === "desc" ? "bg-panel text-white" : "text-zinc-400"}`}>Description</button>
          <button onClick={() => setTab("submissions")} className={`rounded-t-lg px-4 py-2 font-semibold ${tab === "submissions" ? "bg-panel text-white" : "text-zinc-400"}`}>Submissions</button>
        </div>
        <div className="hud-panel rounded-b-xl rounded-tr-xl p-6">
          {tab === "desc" ? (
            <>
              <h1 className="font-display text-xl font-bold text-white">
                {problem.title} {solved && <span className="text-sm text-emerald-400">✓ Solved</span>}
              </h1>
              <p className="mt-1 text-sm text-zinc-400">
                {problem.category} · <span className={`font-semibold ${DIFF_COLOR[problem.difficulty]}`}>{problem.difficulty}</span> ·{" "}
                {problem.acceptance}% acceptance · {problem.solves.toLocaleString()} solves
              </p>
              <p className="mt-4 text-zinc-200">{problem.statement}</p>
              {problem.examples.map((ex, i) => (
                <div key={i} className="mt-4 rounded-lg bg-black/40 p-4 text-sm">
                  <div className="font-semibold text-white">Example {i + 1}</div>
                  <pre className="mt-1 whitespace-pre-wrap text-zinc-300">Input: {ex.input}{"\n"}Output: {ex.output}</pre>
                  {ex.explanation && <p className="mt-1 text-zinc-400">{ex.explanation}</p>}
                </div>
              ))}
              <h3 className="mt-4 font-semibold text-white">Constraints</h3>
              <ul className="mt-1 list-disc pl-5 text-sm text-zinc-400">
                {problem.constraints.map((c) => <li key={c}>{c}</li>)}
              </ul>
              <p className="mt-4 rounded-lg border border-amber-400/30 bg-amber-400/10 px-3 py-2 text-sm text-amber-200">
                💡 Hint: {problem.hint}
              </p>
            </>
          ) : (
            <div className="text-sm text-zinc-400">
              {submitted ? (
                <p>Your latest submission was evaluated by the demo evaluator: <b className="text-white">{result?.verdict}</b> ({result?.passed}/{result?.total} visible test cases passed).</p>
              ) : (
                <p>No submissions in this session yet. Run or submit your code to see a verdict here.</p>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Right: editor + console */}
      <div>
        <div className="flex items-center justify-between rounded-t-xl border border-white/10 bg-panel px-4 py-2">
          <span className="font-mono text-sm text-zinc-300">
            {lang === "python" ? "solution.py" : lang === "cpp" ? "solution.cpp" : lang === "java" ? "Solution.java" : "solution.js"}
          </span>
          <div className="flex gap-1">
            {LANGS.map((l) => (
              <button key={l.key} onClick={() => setLang(l.key)}
                className={`rounded px-2 py-1 text-xs font-semibold ${lang === l.key ? "bg-cyan-400/20 text-cyan-300" : "text-zinc-400"}`}>
                {l.label}
              </button>
            ))}
          </div>
        </div>
        <textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          spellCheck={false}
          className="h-72 w-full resize-y border-x border-white/10 bg-[#0a0a12] p-4 font-mono text-sm text-zinc-100 outline-none"
        />
        <div className="flex gap-2 rounded-b-xl border border-white/10 bg-panel px-4 py-3">
          <button onClick={run} className="rounded-lg bg-zinc-700 px-5 py-2 font-semibold text-white hover:bg-zinc-600">▶ Run</button>
          <button onClick={submit} className="rounded-lg bg-emerald-600 px-5 py-2 font-semibold text-white hover:bg-emerald-500">✓ Submit</button>
          <span className="ml-auto self-center text-xs text-zinc-500">Demo evaluator — no code is executed</span>
        </div>

        <div className="mt-4 rounded-xl border border-white/10 bg-panel p-4">
          <h3 className="font-semibold text-white">Testcase / Test Result</h3>
          {!result ? (
            <p className="mt-2 text-sm text-zinc-400">Run your code to see the demo evaluator&apos;s verdict on the visible test cases.</p>
          ) : (
            <div className="mt-2 text-sm">
              <p className={`font-display text-lg font-bold ${result.verdict === "Accepted" ? "text-emerald-400" : "text-rose-400"}`}>
                {result.verdict} — {result.passed}/{result.total} test cases passed
              </p>
              <ul className="mt-2 space-y-1">
                {result.checks.map((c) => (
                  <li key={c.name} className={c.passed ? "text-emerald-300" : "text-amber-300"}>
                    {c.passed ? "✓" : "✗"} {c.name}: {c.detail}
                  </li>
                ))}
              </ul>
              {result.verdict === "Accepted" && (
                <p className="mt-2 text-emerald-300">+20 XP on first solve{solved ? " (already counted)" : ""}. Well done!</p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
