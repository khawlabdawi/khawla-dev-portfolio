"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Search } from "lucide-react";
import PageLayout from "@/components/PageLayout";
import { useLanguage } from "@/context/LanguageContext";
import { products } from "@/data/products";

const CATEGORIES = [
  { id: "all", en: "All products", ar: "\u0643\u0644 \u0627\u0644\u0645\u0646\u062a\u062c\u0627\u062a", items: [] as string[] },
  { id: "desk", en: "Workspace", ar: "\u0645\u0633\u0627\u062d\u0629 \u0627\u0644\u0639\u0645\u0644", items: ["mousepad", "planner"] },
  { id: "gear", en: "Accessories", ar: "\u0627\u0644\u0625\u0643\u0633\u0633\u0648\u0627\u0631\u0627\u062a", items: ["stickers", "backpack"] },
];

export default function ShopPage() {
  const { t } = useLanguage();
  const [search, setSearch] = useState("");
  const [active, setActive] = useState("all");

  const category = CATEGORIES.find((c) => c.id === active);
  const query = search.trim().toLowerCase();
  const list = products.filter(
    (p) =>
      (active === "all" || category?.items.includes(p.id)) &&
      [p.name.en, p.name.ar, p.description.en, p.description.ar].join(" ").toLowerCase().includes(query)
  );

  return (
    <PageLayout>
      <section className="relative overflow-hidden border-b border-white/10 px-6 pb-16 pt-32">
        <div className="pointer-events-none absolute -top-32 end-0 h-96 w-96 rounded-full bg-brand-500/25 blur-3xl" />
        <div className="relative mx-auto max-w-6xl">
          <p className="text-xs font-semibold tracking-widest text-accent-300" dir="ltr">khawla_dev brand</p>
          <h1 className="mt-4 text-4xl font-bold leading-tight text-white md:text-6xl">
            {t({ en: "Smart products.", ar: "\u0645\u0646\u062a\u062c\u0627\u062a \u0630\u0643\u064a\u0629." })}
            <span className="block text-brand-400">{t({ en: "Designed with care.", ar: "\u0645\u0635\u0645\u0645\u0629 \u0628\u0639\u0646\u0627\u064a\u0629." })}</span>
          </h1>
          <p className="mt-6 max-w-xl leading-8 text-white/60">
            {t({ en: "Gear for developers and students. Pre-order now.", ar: "\u0645\u0646\u062a\u062c\u0627\u062a \u0644\u0644\u0645\u0628\u0631\u0645\u062c\u064a\u0646 \u0648\u0627\u0644\u0637\u0644\u0627\u0628. \u0627\u0637\u0644\u0628 \u0645\u0633\u0628\u0642\u0627\u064b." })}
          </p>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 py-12">
        <div className="relative">
          <Search className="pointer-events-none absolute start-4 top-1/2 h-5 w-5 -translate-y-1/2 text-white/40" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t({ en: "Search products...", ar: "\u0627\u0628\u062d\u062b \u0639\u0646 \u0645\u0646\u062a\u062c..." })}
            className="w-full rounded-xl border border-white/10 bg-white/5 py-4 pe-4 ps-12 text-white outline-none placeholder:text-white/30 focus:border-brand-400"
          />
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[220px_1fr]">
          <aside className="h-fit rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="flex flex-wrap gap-2 lg:flex-col">
              {CATEGORIES.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setActive(c.id)}
                  className={`rounded-xl px-4 py-3 text-start text-sm ${active === c.id ? "bg-brand-500 text-white" : "text-white/60 hover:bg-white/5 hover:text-white"}`}
                >
                  {t({ en: c.en, ar: c.ar })}
                </button>
              ))}
            </div>
            <Link href="/contact" className="mt-4 flex items-center gap-2 border-t border-white/10 pt-4 text-sm text-accent-200 hover:text-white">
              {t({ en: "Need something custom?", ar: "\u0628\u062f\u0643 \u0634\u064a \u0645\u062e\u0635\u0635\u061f" })}
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </aside>

          <div>
            {list.length === 0 && (
              <p className="rounded-2xl border border-dashed border-white/10 py-20 text-center text-white/60">
                {t({ en: "No products found", ar: "\u0645\u0627 \u0644\u0642\u064a\u0646\u0627 \u0645\u0646\u062a\u062c\u0627\u062a" })}
              </p>
            )}
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {list.map((p) => (
                <article key={p.id} className="group flex flex-col overflow-hidden rounded-2xl border border-brand-500/30 bg-gradient-to-b from-brand-500/10 to-transparent transition duration-300 hover:-translate-y-1 hover:border-brand-400 hover:shadow-[0_0_30px_rgba(30,115,179,0.35)]">
                  <Link href={`/shop/${p.id}`} className="block overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    {p.image && <img src={p.image} alt={t(p.name)} className="aspect-[4/5] w-full object-cover transition duration-500 group-hover:scale-105" />}
                  </Link>
                  <div className="flex flex-1 flex-col p-5">
                    <h2 className="font-semibold text-white">{t(p.name)}</h2>
                    <p className="mt-2 flex-1 text-sm leading-6 text-white/60">{t(p.description)}</p>
                    <p className="mt-4 font-bold text-white">{t(p.price)}</p>
                    <div className="mt-4 flex gap-2">
                      <Link href={`/contact?item=${encodeURIComponent(t(p.name))}`} className="flex-1 rounded-lg bg-brand-500 py-2 text-center text-sm font-semibold text-white hover:bg-brand-600">
                        {t({ en: "Pre-order", ar: "\u0627\u0637\u0644\u0628 \u0645\u0633\u0628\u0642\u0627\u064b" })}
                      </Link>
                      <Link href={`/shop/${p.id}`} aria-label={t(p.name)} className="rounded-lg border border-brand-500/40 px-3 py-2 text-accent-200 hover:bg-brand-500/20">
                        <ArrowUpRight className="h-5 w-5" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
