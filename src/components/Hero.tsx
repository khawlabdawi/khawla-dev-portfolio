"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section id="home" className="relative flex min-h-[85vh] items-center overflow-hidden bg-ink-900">
      <div className="absolute inset-0 bg-gradient-to-br from-brand-600/30 via-ink-900 to-ink-950" />
      <div className="absolute right-10 top-1/4 h-96 w-96 rounded-full bg-brand-500/30 blur-3xl" />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 px-6 pb-16 pt-32 lg:grid-cols-2">
        <div className="text-center lg:text-start">
          <div className="mx-auto mb-6 h-1 w-12 rounded bg-brand-400 lg:mx-0" />
          <h1 className="text-5xl font-bold leading-tight text-white md:text-7xl">
            {t({ en: "Build Smarter.", ar: "\u0627\u0628\u0646\u064a \u0628\u0630\u0643\u0627\u0621." })}
            <span className="block text-brand-400">
              {t({ en: "Live Better.", ar: "\u0648\u0639\u064a\u0634 \u0623\u0641\u0636\u0644." })}
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-md text-lg leading-8 text-gray-300 lg:mx-0">
            {t({
              en: "khawla_dev: tech services and smart products, by a fullstack software engineer.",
              ar: "khawla_dev: \u062e\u062f\u0645\u0627\u062a \u062a\u0642\u0646\u064a\u0629 \u0648\u0645\u0646\u062a\u062c\u0627\u062a \u0630\u0643\u064a\u0629\u060c \u0645\u0646 \u0645\u0647\u0646\u062f\u0633\u0629 \u0628\u0631\u0645\u062c\u064a\u0627\u062a Fullstack.",
            })}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4 lg:justify-start">
            <Link href="/shop" className="rounded-xl bg-brand-500 px-7 py-3 font-medium text-white transition hover:scale-105 hover:bg-brand-600">
              {t({ en: "Explore Products", ar: "\u062a\u0635\u0641\u062d \u0627\u0644\u0645\u0646\u062a\u062c\u0627\u062a" })}
            </Link>
            <Link href="/services" className="rounded-xl border border-white/30 px-7 py-3 font-medium text-white transition hover:bg-white/10">
              {t({ en: "Our Services", ar: "\u062e\u062f\u0645\u0627\u062a\u0646\u0627" })}
            </Link>
          </div>
        </div>

        <div className="flex flex-col items-center">
          <div className="flex h-96 w-64 rotate-3 flex-col items-center justify-center gap-6 rounded-3xl border-2 border-accent-200/60 bg-white/5 shadow-[0_0_80px_rgba(61,141,208,0.55)] backdrop-blur">
            <img src="/logo.png" alt="khawla_dev" className="h-28 w-28 rounded-full object-cover" />
            <p className="text-xl font-semibold text-white" dir="ltr">khawla_dev</p>
            <svg viewBox="0 0 24 24" className="h-12 w-12 text-accent-200" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><path d="M5 10a3 3 0 0 1 0 4M9 8a6 6 0 0 1 0 8M13 6a9 9 0 0 1 0 12M17 4a12 12 0 0 1 0 16" /></svg>
            <p className="text-sm text-accent-200" dir="ltr">Tap &middot; Connect</p>
          </div>
          <div className="mt-4 h-3 w-72 rounded-full bg-brand-400 shadow-[0_0_50px_rgba(61,141,208,0.9)]" />
          <p className="mt-4 text-sm text-white/50">
            {t({ en: "Smart NFC products, coming soon", ar: "\u0645\u0646\u062a\u062c\u0627\u062a NFC \u0627\u0644\u0630\u0643\u064a\u0629 \u0642\u0631\u064a\u0628\u0627\u064b" })}
          </p>
        </div>
      </div>
    </section>
  );
}
