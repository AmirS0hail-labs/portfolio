"use client";

/**
 * SplitHero — Full-width split-personality hero inspired by Adham Dannaway.
 *
 * Left side: Frontend identity (UI mockups, component art)
 * Center: Your headshot photo
 * Right side: Backend identity (terminal art, server elements)
 * Below: Name, tagline, and CTAs
 *
 * Breaks out of the page container for full-bleed effect.
 * Collapses to stacked layout on mobile.
 */

import { useEffect, useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";

interface SplitHeroCTA {
  label: string;
  href: string;
  variant: "primary" | "secondary";
  download?: string;
}

interface SplitHeroProps {
  headline: string;
  subheadline: string;
  ctas: SplitHeroCTA[];
  imageSrc?: string;
}

/* ── Decorative CSS art components ── */

function BrowserMockup() {
  return (
    <div className="w-48 md:w-56 rounded-lg overflow-hidden shadow-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 transform -rotate-2 hover:rotate-0 transition-transform duration-500">
      {/* Title bar */}
      <div className="flex items-center gap-1.5 px-3 py-2 bg-neutral-100 dark:bg-neutral-800 border-b border-neutral-200 dark:border-neutral-700">
        <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
        <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
        <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
        <span className="ml-2 text-[10px] text-neutral-400 font-mono">dashboard.tsx</span>
      </div>
      {/* Content area — abstract UI blocks */}
      <div className="p-3 space-y-2">
        <div className="h-3 w-3/4 rounded bg-accent-200 dark:bg-accent-800" />
        <div className="h-2 w-full rounded bg-neutral-100 dark:bg-neutral-800" />
        <div className="h-2 w-5/6 rounded bg-neutral-100 dark:bg-neutral-800" />
        <div className="flex gap-1.5 mt-3">
          <div className="h-8 flex-1 rounded bg-accent-100 dark:bg-accent-900/50" />
          <div className="h-8 flex-1 rounded bg-accent-100 dark:bg-accent-900/50" />
          <div className="h-8 flex-1 rounded bg-accent-100 dark:bg-accent-900/50" />
        </div>
        <div className="h-16 w-full rounded bg-gradient-to-br from-accent-100 to-accent-200 dark:from-accent-900/30 dark:to-accent-800/30 mt-2" />
      </div>
    </div>
  );
}

function ComponentSnippet() {
  return (
    <div className="w-44 md:w-52 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 p-3 shadow-md transform rotate-2 hover:rotate-0 transition-transform duration-500">
      <div className="flex items-center gap-2 mb-2">
        <div className="w-6 h-6 rounded bg-accent-400 dark:bg-accent-600 flex items-center justify-center">
          <span className="text-white text-[9px] font-bold">UI</span>
        </div>
        <span className="text-[11px] font-mono text-accent-600 dark:text-accent-400">&lt;Button /&gt;</span>
      </div>
      <div className="flex gap-1.5">
        <div className="h-6 px-2 rounded text-[9px] bg-accent-500 text-white flex items-center">Primary</div>
        <div className="h-6 px-2 rounded text-[9px] border border-accent-300 dark:border-accent-700 text-accent-700 dark:text-accent-300 flex items-center">Secondary</div>
      </div>
      <div className="flex gap-1 mt-2">
        {["#0f2738", "#1d7aad", "#3b9fd4", "#d4eaf7"].map((c) => (
          <div key={c} className="w-5 h-5 rounded-sm" style={{ backgroundColor: c }} />
        ))}
      </div>
    </div>
  );
}

function TerminalMockup() {
  return (
    <div className="w-48 md:w-56 rounded-lg overflow-hidden shadow-lg border border-neutral-200 dark:border-neutral-700 bg-neutral-900 transform rotate-2 hover:rotate-0 transition-transform duration-500">
      {/* Title bar */}
      <div className="flex items-center gap-1.5 px-3 py-2 bg-neutral-800 border-b border-neutral-700">
        <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
        <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
        <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
        <span className="ml-2 text-[10px] text-neutral-500 font-mono">terminal</span>
      </div>
      {/* Terminal content */}
      <div className="p-3 font-mono text-[10px] leading-relaxed">
        <p className="text-green-400">$ rails server</p>
        <p className="text-neutral-400">Booting Puma...</p>
        <p className="text-neutral-400">Listening on http://0.0.0.0:3000</p>
        <p className="text-green-400 mt-1">$ docker compose up</p>
        <p className="text-accent-400">✓ postgres ready</p>
        <p className="text-accent-400">✓ redis ready</p>
        <p className="text-accent-300">✓ api-gateway ready</p>
      </div>
    </div>
  );
}

function DatabaseSchema() {
  return (
    <div className="w-44 md:w-52 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 p-3 shadow-md transform -rotate-2 hover:rotate-0 transition-transform duration-500">
      <div className="flex items-center gap-2 mb-2">
        <svg className="w-4 h-4 text-accent-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <ellipse cx="12" cy="5" rx="9" ry="3" />
          <path d="M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5" />
          <path d="M3 12c0 1.66 4.03 3 9 3s9-1.34 9-3" />
        </svg>
        <span className="text-[11px] font-mono text-accent-600 dark:text-accent-400">users</span>
      </div>
      <div className="space-y-1 font-mono text-[9px]">
        <div className="flex justify-between text-neutral-600 dark:text-neutral-400">
          <span>id</span><span className="text-accent-500">uuid PK</span>
        </div>
        <div className="flex justify-between text-neutral-600 dark:text-neutral-400">
          <span>email</span><span className="text-neutral-400">varchar</span>
        </div>
        <div className="flex justify-between text-neutral-600 dark:text-neutral-400">
          <span>plan_id</span><span className="text-accent-500">uuid FK</span>
        </div>
        <div className="flex justify-between text-neutral-600 dark:text-neutral-400">
          <span>created_at</span><span className="text-neutral-400">timestamptz</span>
        </div>
      </div>
    </div>
  );
}

export function SplitHero({ headline, subheadline, ctas, imageSrc }: SplitHeroProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Trigger entrance animation after mount
    const t = setTimeout(() => setMounted(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className="relative w-full overflow-hidden" aria-label="Introduction">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-accent-50 via-neutral-50 to-neutral-50 dark:from-accent-950 dark:via-neutral-950 dark:to-neutral-950" />

      {/* Diagonal accent stripe — decorative */}
      <div
        className="absolute inset-0 opacity-[0.04] dark:opacity-[0.06]"
        style={{
          backgroundImage: `repeating-linear-gradient(
            -45deg,
            transparent,
            transparent 40px,
            var(--color-accent-500) 40px,
            var(--color-accent-500) 41px
          )`,
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-6 pt-16 pb-8 sm:pt-24 sm:pb-12">
        {/* ── Split zone: Frontend | Photo | Backend ── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-4 items-center mb-12 lg:mb-16">
          {/* Left — Frontend */}
          <div
            className={`flex flex-col items-center lg:items-end gap-4 transition-all duration-700 ${
              mounted ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
            }`}
          >
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-neutral-100 tracking-tight">
              frontend
            </h2>
            <p className="text-sm text-neutral-500 dark:text-neutral-400 text-center lg:text-right max-w-[240px]">
              Crafting intuitive interfaces with React, TypeScript & modern tooling
            </p>
            <div className="flex flex-col gap-3 items-center lg:items-end">
              <BrowserMockup />
              <ComponentSnippet />
            </div>
          </div>

          {/* Center — Headshot */}
          <div
            className={`flex justify-center transition-all duration-700 delay-200 ${
              mounted ? "opacity-100 scale-100" : "opacity-0 scale-90"
            }`}
          >
            <div className="relative">
              {/* Glow ring */}
              <div className="absolute -inset-3 rounded-full bg-gradient-to-br from-accent-400 to-accent-700 opacity-20 blur-xl" />
              <div className="relative w-48 h-48 sm:w-64 sm:h-64 lg:w-72 lg:h-72 rounded-full overflow-hidden border-4 border-white dark:border-neutral-800 shadow-2xl">
                <Image
                  src={imageSrc || "/images/headshot-placeholder.svg"}
                  alt={`${headline} — Full Stack Developer`}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>

          {/* Right — Backend */}
          <div
            className={`flex flex-col items-center lg:items-start gap-4 transition-all duration-700 ${
              mounted ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
            }`}
          >
            <h2 className="font-mono text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-neutral-100 tracking-tight">
              &lt;backend&gt;
            </h2>
            <p className="text-sm text-neutral-500 dark:text-neutral-400 text-center lg:text-left max-w-[240px]">
              Building resilient APIs, databases & infrastructure that scale
            </p>
            <div className="flex flex-col gap-3 items-center lg:items-start">
              <TerminalMockup />
              <DatabaseSchema />
            </div>
          </div>
        </div>

        {/* ── Name + Tagline + CTAs ── */}
        <div
          className={`text-center transition-all duration-700 delay-500 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100 mb-4">
            {headline}
          </h1>
          <p className="text-lg sm:text-xl text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto leading-relaxed mb-8">
            {subheadline}
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {ctas.map((cta) => (
              <Button
                key={cta.href}
                href={cta.href}
                variant={cta.variant}
                size="lg"
                download={cta.download}
              >
                {cta.label}
              </Button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
