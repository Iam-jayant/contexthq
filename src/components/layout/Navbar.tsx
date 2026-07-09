"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { label: "Docs", href: "/docs" },
  { label: "API", href: "/docs#api" },
  { label: "SDK", href: "/docs#sdk" },
  { label: "GitHub", href: "https://github.com/iam-jayant/contexthq", external: true },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="relative z-50 w-full border-b border-neutral-800/40 bg-background/90 pt-[10px]">
      <div className="flex h-14 w-full items-center justify-between px-6 lg:px-12 xl:px-16">
        <Link
          href="/"
          className="group flex h-9 items-center border border-neutral-800 hover:border-neon/40 transition-all bg-[#050505]/80 px-5"
        >
          <span className="text-[13.5px] font-black tracking-[0.2em] text-foreground font-[family-name:var(--font-jetbrains)]">
            CONTEXT<span className="text-neon">HQ</span>
          </span>
        </Link>

        <div className="hidden h-9 items-center border border-neutral-800 bg-[#050505]/80 sm:flex">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              target={item.external ? "_blank" : undefined}
              rel={item.external ? "noopener noreferrer" : undefined}
              className={`h-full flex items-center border-l border-neutral-800 px-5 text-[10.5px] font-bold uppercase tracking-[0.18em] transition-colors first:border-l-0 hover:text-neon font-[family-name:var(--font-jetbrains)] ${
                pathname === item.href ? "text-neon" : "text-neutral-400"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
