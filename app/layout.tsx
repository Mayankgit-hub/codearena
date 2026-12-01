import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "CodeArena — Code. Compete. Improve. Dominate.",
  description:
    "A competitive coding platform for students: skill-based 1v1 battles, solo challenges, leaderboards, Elo and XP.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-void font-body antialiased">
        <Navbar />
        <main className="mx-auto w-full max-w-7xl px-4 pb-16 sm:px-6">{children}</main>
        <footer className="border-t border-white/10 py-6 text-center text-xs text-zinc-500">
          CodeArena — Code. Compete. Improve. Dominate. · Demo build: battles use demo
          rivals and a demo evaluator (no code is executed).
        </footer>
      </body>
    </html>
  );
}
