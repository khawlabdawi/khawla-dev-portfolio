"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import PageLayout from "@/components/PageLayout";
import { useLanguage } from "@/context/LanguageContext";
import { products } from "@/data/products";

export default function ProductPage() {
  const { t } = useLanguage();
  const { id } = useParams<{ id: string }>();
  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <PageLayout>
        <div className="px-6 py-40 text-center text-white">
          <p>{t({ en: "Product not found", ar: "\u0627\u0644\u0645\u0646\u062a\u062c \u063a\u064a\u0631 \u0645\u0648\u062c\u0648\u062f" })}</p>
          <Link href="/shop" className="mt-4 inline-block text-accent-200">{t({ en: "Back to shop", ar: "\u0631\u062c\u0648\u0639 \u0644\u0644\u0645\u062a\u062c\u0631" })}</Link>
        </div>
      </PageLayout>
    );
  }

  const others = products.filter((p) => p.id !== product.id).slice(0, 3);

  return (
    <PageLayout>
      <section className="mx-auto w-full max-w-6xl px-6 pb-24 pt-32">
        <nav className="flex gap-2 text-sm text-white/50">
          <Link href="/shop" className="hover:text-white">{t({ en: "Shop", ar: "\u0627\u0644\u0645\u062a\u062c\u0631" })}</Link>
          <span>/</span>
          <span className="text-accent-200">{t(product.name)}</span>
        </nav>

        <div className="mt-8 grid gap-10 lg:grid-cols-2">
          <div className="overflow-hidden rounded-2xl border border-brand-500/30 shadow-[0_0_40px_rgba(30,115,179,0.3)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {product.image && <img src={product.image} alt={t(product.name)} className="aspect-[4/5] w-full object-cover" />}
          </div>

          <div>
            <h1 className="text-3xl font-bold text-white md:text-4xl">{t(product.name)}</h1>
            <p className="mt-4 leading-8 text-white/70">{t(product.description)}</p>
            <p className="mt-6 text-3xl font-bold text-white">{t(product.price)}</p>
            <Link href={`/contact?item=${encodeURIComponent(t(product.name))}`} className="mt-6 block rounded-xl bg-brand-500 py-3 text-center font-semibold text-white hover:bg-brand-600">
              {t({ en: "Pre-order", ar: "\u0627\u0637\u0644\u0628 \u0645\u0633\u0628\u0642\u0627\u064b" })}
            </Link>

            <h2 className="mt-10 border-b border-white/10 pb-2 font-semibold text-white">{t({ en: "Specifications", ar: "\u0627\u0644\u0645\u0648\u0627\u0635\u0641\u0627\u062a" })}</h2>
            <dl>
              {product.specs.map((s) => (
                <div key={s.label.en} className="flex justify-between gap-4 border-b border-white/5 py-3 text-sm">
                  <dt className="text-white/50">{t(s.label)}</dt>
                  <dd className="text-white">{t(s.value)}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <h2 className="mt-20 text-2xl font-bold text-white">{t({ en: "You might also like", ar: "\u0645\u0645\u0643\u0646 \u064a\u0639\u062c\u0628\u0643 \u0643\u0645\u0627\u0646" })}</h2>
        <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3">
          {others.map((p) => (
            <Link key={p.id} href={`/shop/${p.id}`} className="overflow-hidden rounded-2xl border border-brand-500/30 transition hover:-translate-y-1 hover:border-brand-400">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {p.image && <img src={p.image} alt={t(p.name)} className="aspect-[4/5] w-full object-cover" />}
              <p className="p-3 font-semibold text-white">{t(p.name)}</p>
            </Link>
          ))}
        </div>
      </section>
    </PageLayout>
  );
}
