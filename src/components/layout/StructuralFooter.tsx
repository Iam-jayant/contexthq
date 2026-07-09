"use client";

import Link from "next/link";

export default function StructuralFooter() {
  return (
    <footer className="mt-auto border-t border-neutral-800/60 bg-[#050505]/90 py-12 pb-24 w-full px-6 lg:px-12 xl:px-16">
      <div className="flex flex-col md:flex-row justify-between items-center gap-6">
        {/* Left: Brand */}
        <div className="flex flex-col items-center md:items-start gap-2">
          <Link
            href="/"
            className="flex h-8 items-center border border-neutral-800 bg-[#050505]/80 px-4"
          >
            <span className="text-[11px] font-black tracking-[0.2em] text-foreground font-[family-name:var(--font-jetbrains)]">
              CONTEXT<span className="text-neon">HQ</span>
            </span>
          </Link>
          <span className="text-[10px] text-neutral-500 font-[family-name:var(--font-jetbrains)] mt-1">
            Autonomous Wallet Intelligence
          </span>
        </div>

        {/* Center: Metadata */}
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[10px] text-neutral-500 font-[family-name:var(--font-jetbrains)]">
          <span>Engine: <span className="text-neutral-400">Gemini 1.5 Flash</span></span>
          <span>·</span>
          <span>Indexing: <span className="text-neutral-400">Covalent GoldRush</span></span>
          <span>·</span>
          <span>SDK: <span className="text-neutral-400">v1.0.0</span></span>
        </div>

        {/* Right: Links */}
        <div className="flex items-center gap-6 text-[11px] font-bold text-neutral-400 font-[family-name:var(--font-jetbrains)]">
          <Link href="/docs" className="hover:text-neon transition-colors">
            DOCS
          </Link>
          <a
            href="https://goldrush.dev"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-neon transition-colors"
          >
            COVALENT
          </a>
          <span className="text-neutral-600">
            © {new Date().getFullYear()} CONTEXTHQ
          </span>
        </div>
      </div>
    </footer>
  );
}
