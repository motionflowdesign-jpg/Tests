"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <span className="text-2xl">🪪</span>
          <span className="font-bold text-lg tracking-tight group-hover:text-accent transition-colors">
            US License Tests
          </span>
        </Link>
        <nav className="flex items-center gap-6">
          <Link
            href="/"
            className={`text-sm font-medium transition-colors hover:text-accent ${
              pathname === "/" ? "text-accent" : "text-muted"
            }`}
          >
            Tests
          </Link>
          <Link
            href="/history"
            className={`text-sm font-medium transition-colors hover:text-accent ${
              pathname === "/history" ? "text-accent" : "text-muted"
            }`}
          >
            History
          </Link>
        </nav>
      </div>
    </header>
  );
}
