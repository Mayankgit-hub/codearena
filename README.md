# CodeArena — Code. Compete. Improve. Dominate.

A competitive coding platform for students. Challenge other students in live
1v1 coding battles, climb the Elo leaderboard, earn XP and badges, and
represent your college.

Think LeetCode + Codeforces + Chess.com matchmaking + Duolingo-style
progression — built as a student coding arena.

## Features (MVP)

- **Student profiles** — name, username, college, skill level
  (Beginner / Intermediate / Advanced / Expert), languages, topics.
  Starting Elo by level: Beginner 1000, Intermediate 1250, Advanced 1500,
  Expert 1750.
- **Skill-based matchmaking** — 1v1 battles pair you with a demo rival in
  your Elo band (Beginner / Intermediate / Advanced / Random). Beginners are
  kept away from experts unless Random is chosen.
- **1v1 battles** — 3-2-1 countdown, 15-minute clock, live rival progress,
  first correct solution wins (or higher progress at time-up). Elo updates
  with K=32; winners earn +70 XP, losers +15 XP.
- **Problem library** — 13 problems across 10 categories (Arrays, Strings,
  Linked Lists, Stacks & Queues, Trees & Graphs, Dynamic Programming,
  Sorting & Searching, Mathematics, Recursion, Competitive Programming),
  including Two Sum, Next Greater Element and Dijkstra's Shortest Path,
  in a LeetCode-style table.
- **Solo workspace** — LeetCode-style editor (Python / C++ / Java /
  JavaScript) with Description / Submissions tabs and a Testcase /
  Test Result console. First solve earns +20 XP.
- **Leaderboards** — global Elo leaderboard and College-vs-College
  (JECRC, LNMIIT, MNIT Jaipur and more).
- **Achievements** — 12 badges including First Blood, Problem Solver,
  Unstoppable and Algorithm Master.
- **Community** — student search, direct challenges, discussion feed,
  likes and study groups.
- **Futuristic UI** — dark void-black theme, neon cyan/violet/fuchsia,
  Orbitron display type, glass HUD panels, arena grid and a 3D-style
  arena-core visual.

## Demo mode — please read

This is a **working demo MVP with no backend**:

- Profiles, XP, battle history and submissions are stored in the browser
  (`localStorage`).
- Rivals are **demo rivals** with seeded ratings — there is no live
  multiplayer synchronisation yet.
- The code evaluator is a **demo evaluator**: it runs static pattern
  checks against the visible test cases and **never executes untrusted
  code**. A production deployment must plug an isolated execution service
  (for example Judge0) behind `lib/evaluate.ts`.

## Tech stack

- Next.js 14 (App Router) + React 18 + TypeScript
- Tailwind CSS
- No database — local state / localStorage for the demo

## Run it locally

```bash
npm install
npm run dev
```

Then open <http://localhost:3000>.

Production build:

```bash
npm run build
npm start
```

## Project structure

```
app/
  page.tsx            Landing / home (hero, top of the arena, game modes)
  layout.tsx          Root layout + navbar + footer
  globals.css         Tailwind + arena/HUD styles
  profile/            Fighter profile onboarding
  dashboard/          Stats, Find Match, Daily Challenge, history
  problems/           LeetCode-style problem table
  problems/[id]/      Solo workspace (editor + demo evaluator)
  battle/             Find Match → countdown → live 1v1 battle
  leaderboard/        Global + College-vs-College
  community/          Feed, student search, challenges
components/
  Navbar.tsx
lib/
  data.ts             Problems, rivals, colleges, achievements, Elo math
  store.ts            localStorage profile / battles / submissions
  evaluate.ts         Demo evaluator (static checks only)
```

## Roadmap

- Real-time matchmaking and live 1v1 battles (Supabase Realtime)
- Isolated code execution via Judge0
- Auth (incl. Google), real user accounts and friends
- Survival, Speed Coding, Daily Challenge and Team Battle modes
- Weekly / monthly leaderboards and college competitions
