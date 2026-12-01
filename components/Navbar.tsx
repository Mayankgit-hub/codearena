"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { loadProfile, Profile } from "@/lib/store";

const LINKS = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/problems", label: "Problems" },
  { href: "/battle", label: "Battle" },
  { href: "/leaderboard", label: "Leaderboard" },
  { href: "/community", label: "Community" },
  { href: "/profile", label: "Profile" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [profile, setProfile] = useState<Profile | null>(null);

  useEffect(() => {
    setProfile(loadProfile());
    const onStorage = () => setProfile(loadProfile());
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-void/85 backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-cyan-400 to-violet-600 font-display text-lg font-black text-white">
            CA
          </span>
          <span className="font-display text-lg font-bold tracking-wider text-white">
            CODE<span className="text-cyan-400">ARENA</span>
          </span>
        </Link>
        <nav className="ml-2 flex flex-wrap items-center gap-1 text-sm">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`rounded-md px-3 py-1.5 font-medium transition ${
                pathname === l.href || pathname.startsWith(l.href + "/")
                  ? "bg-white/10 text-cyan-300"
                  : "text-zinc-400 hover:bg-white/5 hover:text-white"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-3 text-sm">
          {profile ? (
            <>
              <span className="hidden rounded-full border border-cyan-400/40 px-3 py-1 text-cyan-300 sm:inline">
                ⚡ {profile.xp} XP
              </span>
              <span className="hidden rounded-full border border-violet-400/40 px-3 py-1 text-violet-300 sm:inline">
                {profile.elo} Elo
              </span>
              <Link
                href="/profile"
                className="flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 font-semibold text-white"
              >
                <span className="grid h-6 w-6 place-items-center rounded-full bg-gradient-to-br from-cyan-400 to-fuchsia-500 text-xs">
                  {profile.name.charAt(0).toUpperCase()}
                </span>
                {profile.username}
              </Link>
            </>
          ) : (
            <Link
              href="/profile"
              className="rounded-lg bg-gradient-to-r from-cyan-500 to-violet-600 px-4 py-2 font-semibold text-white"
            >
              Create profile
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
