"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

const CATEGORIES = [
  { href: "/services", en: "Tech Services", ar: "\u062e\u062f\u0645\u0627\u062a \u062a\u0642\u0646\u064a\u0629", den: "Software and graduation projects", dar: "\u0628\u0631\u0645\u062c\u064a\u0627\u062a \u0648\u0645\u0634\u0627\u0631\u064a\u0639 \u062a\u062e\u0631\u062c" },
  { href: "/shop", en: "Shop", ar: "\u0627\u0644\u0645\u062a\u062c\u0631", den: "Gear for developers and students", dar: "\u0645\u0646\u062a\u062c\u0627\u062a \u0644\u0644\u0645\u0628\u0631\u0645\u062c\u064a\u0646 \u0648\u0627\u0644\u0637\u0644\u0627\u0628" },
  { href: "/projects", en: "Our Work", ar: "\u0623\u0639\u0645\u0627\u0644\u0646\u0627", den: "Projects we have built", dar: "\u0645\u0634\u0627\u0631\u064a\u0639 \u0628\u0646\u064a\u0646\u0627\u0647\u0627" },
];

const FEATURED = [
  { img: "/products/mousepad.svg", en: "Git Mouse Pad", ar: "\u0645\u0627\u0648\u0633 \u0628\u0627\u062f \u0627\u0644\u0623\u0648\u0627\u0645\u0631" },
  { img: "/products/stickers.svg", en: "Developer Stickers", ar: "\u0633\u062a\u064a\u0643\u0631\u0627\u062a \u0627\u0644\u0645\u0628\u0631\u0645\u062c\u064a\u0646" },
  { img: "/products/notebook.svg", en: "Code Planner", ar: "\u062f\u0641\u062a\u0631 \u062a\u062e\u0637\u064a\u0637 \u0627\u0644\u0643\u0648\u062f" },
  { img: "/products/bag.svg", en: "Developer Backpack", ar: "\u0634\u0646\u062a\u0627\u064a\u0629 \u0627\u0644\u0645\u0628\u0631\u0645\u062c" },
];

const card = "rounded-2xl border border-brand-500/30 bg-gradient-to-b from-brand-500/10 to-transparent transition duration-300 hover:-translate-y-1 hover:border-brand-400 hover:shadow-[0_0_30px_rgba(30,115,179,0.35)]";

export default function HomeShowcase() {
  const { t } = useLanguage();

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-24">
      <div className="grid gap-4 sm:grid-cols-3">
        {CATEGORIES.map((c) => (
          <Link key={c.href} href={c.href} className={card + " p-6 text-center"}>
            <h3 className="text-lg font-semibold text-white">{t({ en: c.en, ar: c.ar })}</h3>
            <p className="mt-2 text-sm text-white/60">{t({ en: c.den, ar: c.dar })}</p>
          </Link>
        ))}
      </div>

      <div className="mt-16 flex items-center justify-between gap-4">
        <h2 className="border-s-4 border-brand-500 ps-3 text-2xl font-bold text-white">
          {t({ en: "Featured Products", ar: "\u0645\u0646\u062a\u062c\u0627\u062a \u0645\u062e\u062a\u0627\u0631\u0629" })}
        </h2>
        <Link href="/shop" className="text-sm text-accent-200 hover:text-white">
          {t({ en: "View all", ar: "\u0639\u0631\u0636 \u0627\u0644\u0643\u0644" })}
        </Link>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {FEATURED.map((p) => (
          <article key={p.img} className={card + " flex flex-col overflow-hidden"}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.img} alt={t({ en: p.en, ar: p.ar })} className="aspect-[4/5] w-full object-cover" />
            <div className="flex flex-1 flex-col gap-3 p-4">
              <h3 className="flex-1 font-semibold text-white">{t({ en: p.en, ar: p.ar })}</h3>
              <Link href={`/contact?item=${encodeURIComponent(t({ en: p.en, ar: p.ar }))}`} className="rounded-lg bg-brand-500 px-3 py-2 text-center text-sm font-semibold text-white hover:bg-brand-600">
                {t({ en: "Pre-order", ar: "\u0627\u0637\u0644\u0628 \u0645\u0633\u0628\u0642\u0627\u064b" })}
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
