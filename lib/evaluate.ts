// ─── Demo evaluator ────────────────────────────────────────────────────────
// IMPORTANT: this is a *demo evaluator*. It does NOT execute untrusted code.
// It runs static pattern checks against the visible test cases: it looks for
// the key data structure / approach the problem needs, and reports per-case
// PASS/FAIL on that basis. A production deployment must plug in an isolated
// execution service (e.g. Judge0) behind this same interface.

import { Problem } from "./data";

export interface EvalResult {
  verdict: "Accepted" | "Wrong Answer" | "Needs work";
  passed: number;
  total: number;
  checks: { name: string; passed: boolean; detail: string }[];
}

export function evaluate(problem: Problem, code: string): EvalResult {
  const lower = code.toLowerCase();
  const approachHit = problem.checks.some((c) => lower.includes(c.toLowerCase()));
  const hasRealCode = code.replace(/[#/].*/g, "").trim().length > 20;
  const checks = [
    {
      name: "Approach check",
      passed: approachHit,
      detail: approachHit
        ? `Found a key idea for this problem (${problem.checks.join(" / ")}).`
        : `Hint: this problem needs ${problem.checks.join(" / ")} — ${problem.hint}`,
    },
    {
      name: "Code present",
      passed: hasRealCode,
      detail: hasRealCode ? "Solution body is non-trivial." : "Write more than a stub — the function body is almost empty.",
    },
  ];
  const passedChecks = checks.filter((c) => c.passed).length;
  // Map checks onto the visible test cases: all pass only when both checks pass.
  const total = problem.examples.length;
  const passed = passedChecks === 2 ? total : passedChecks === 1 ? Math.max(0, total - 1) : 0;
  return {
    verdict: passed === total ? "Accepted" : passed > 0 ? "Wrong Answer" : "Needs work",
    passed,
    total,
    checks,
  };
}
