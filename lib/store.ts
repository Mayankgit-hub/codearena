import { Profile, START_ELO } from "./data";

export type { Profile } from "./data";

const PROFILE_KEY = "codearena.profile.v1";
const BATTLES_KEY = "codearena.battles.v1";
const SUBMISSIONS_KEY = "codearena.submissions.v1";

export interface BattleRecord {
  id: string;
  rival: string;
  problem: string;
  result: "win" | "loss";
  eloChange: number;
  xp: number;
  date: string;
}

export interface SubmissionRecord {
  problemId: string;
  language: string;
  verdict: string;
  date: string;
}

export function loadProfile(): Profile | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(PROFILE_KEY);
    return raw ? (JSON.parse(raw) as Profile) : null;
  } catch {
    return null;
  }
}

export function saveProfile(p: Profile) {
  localStorage.setItem(PROFILE_KEY, JSON.stringify(p));
}

export function createProfile(input: {
  name: string;
  username: string;
  college: string;
  level: Profile["level"];
  languages: string[];
  topics: string[];
}): Profile {
  const p: Profile = {
    ...input,
    elo: START_ELO[input.level],
    xp: 0,
    wins: 0,
    losses: 0,
    streak: 0,
    solved: [],
  };
  saveProfile(p);
  return p;
}

export function loadBattles(): BattleRecord[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(BATTLES_KEY) || "[]");
  } catch {
    return [];
  }
}

export function addBattle(b: BattleRecord) {
  const list = loadBattles();
  list.unshift(b);
  localStorage.setItem(BATTLES_KEY, JSON.stringify(list.slice(0, 50)));
}

export function loadSubmissions(): SubmissionRecord[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(SUBMISSIONS_KEY) || "[]");
  } catch {
    return [];
  }
}

export function addSubmission(s: SubmissionRecord) {
  const list = loadSubmissions();
  list.unshift(s);
  localStorage.setItem(SUBMISSIONS_KEY, JSON.stringify(list.slice(0, 100)));
}
