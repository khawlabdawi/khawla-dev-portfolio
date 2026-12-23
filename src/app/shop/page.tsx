"use client";

import Link from "next/link";
import PageLayout from "@/components/PageLayout";
import { useLanguage } from "@/context/LanguageContext";

type Text = { en: string; ar: string };
type Product = { name: Text; description: Text; price: Text; image?: string };

const soon: Text = { en: "Coming soon", ar: "\u0642\u0631\u064a\u0628\u0627\u064b" };

const products: Product[] = [
  {
    name: { en: "Git Mouse Pad", ar: "\u0645\u0627\u0648\u0633 \u0628\u0627\u062f \u0627\u0644\u0623\u0648\u0627\u0645\u0631" },
    description: { en: "Large desk pad with daily Git commands.", ar: "\u0645\u0633\u0627\u062d\u0629 \u0643\u0628\u064a\u0631\u0629 \u0648\u0623\u0648\u0627\u0645\u0631 Git \u062f\u0627\u064a\u0645\u0627\u064b \u0642\u062f\u0627\u0645\u0643." },
    price: soon,
    image: "/products/mousepad.svg",
  },
  {
    name: { en: "Developer Stickers", ar: "\u0633\u062a\u064a\u0643\u0631\u0627\u062a \u0627\u0644\u0645\u0628\u0631\u0645\u062c\u064a\u0646" },
    description: { en: "Make your laptop speak your language.", ar: "\u062e\u0644\u064a \u0644\u0627\u0628\u062a\u0648\u0628\u0643 \u064a\u062d\u0643\u064a \u0628\u0644\u063a\u062a\u0643." },
    price: soon,
    image: "/products/stickers.svg",
  },
  {
    name: { en: "Code Planner", ar: "\u062f\u0641\u062a\u0631 \u062a\u062e\u0637\u064a\u0637 \u0627\u0644\u0643\u0648\u062f" },
    description: { en: "Sketch screens and tables before you code.", ar: "\u0627\u0631\u0633\u0645 \u0627\u0644\u0648\u0627\u062c\u0647\u0627\u062a \u0648\u0627\u0644\u062c\u062f\u0627\u0648\u0644 \u0642\u0628\u0644 \u0645\u0627 \u062a\u0643\u062a\u0628 \u0627\u0644\u0643\u0648\u062f." },
    price: soon,
    image: "/products/notebook.svg",
  },
  {
    name: { en: "Developer Backpack", ar: "\u0634\u0646\u062a\u0627\u064a\u0629 \u0627\u0644\u0645\u0628\u0631\u0645\u062c" },
    description: { en: "A tidy place for your laptop and cables. Pre-launch design.", ar: "\u0645\u0643\u0627\u0646 \u0645\u0631\u062a\u0628 \u0644\u0644\u0627\u0628\u062a\u0648\u0628 \u0648\u0627\u0644\u0643\u0627\u0628\u0644\u0627\u062a. \u062a\u0635\u0645\u064a\u0645 \u0642\u0628\u0644 \u0627\u0644\u0625\u0637\u0644\u0627\u0642." },
    price: soon,
    image: "/products/bag.svg",
  },
];

export default function ShopPage() {
  const { t } = useLanguage();

  const features = [
    { title: t({ en: "Made for your day", ar: "\u0645\u0635\u0645\u0645\u0629 \u0644\u064a\u0648\u0645\u0643" }), text: t({ en: "Ideas born from study and coding routines.", ar: "\u0623\u0641\u0643\u0627\u0631 \u0645\u0646 \u0642\u0644\u0628 \u064a\u0648\u0645 \u0627\u0644\u062f\u0631\u0627\u0633\u0629 \u0648\u0627\u0644\u0628\u0631\u0645\u062c\u0629." }) },
    { title: t({ en: "Calm and tidy", ar: "\u0647\u062f\u0648\u0621 \u0648\u062a\u0631\u062a\u064a\u0628" }), text: t({ en: "Clean design with a place for what matters.", ar: "\u062a\u0635\u0645\u064a\u0645 \u0628\u0633\u064a\u0637 \u0628\u064a\u0639\u0637\u064a \u0643\u0644 \u0634\u064a \u0645\u0647\u0645 \u0645\u0643\u0627\u0646\u0647." }) },
    { title: t({ en: "Direct contact", ar: "\u062a\u0648\u0627\u0635\u0644 \u0645\u0628\u0627\u0634\u0631" }), text: t({ en: "You talk to the designer herself.", ar: "\u0628\u062a\u062d\u0643\u064a \u0645\u0639 \u0627\u0644\u0645\u0635\u0645\u0645\u0629 \u0646\u0641\u0633\u0647\u0627." }) },
  ];

  const steps = [
    t({ en: "Choose your product", ar: "\u0627\u062e\u062a\u0627\u0631 \u0645\u0646\u062a\u062c\u0643" }),
    t({ en: "Send a pre-order request", ar: "\u0627\u0628\u0639\u062a \u0637\u0644\u0628 \u0645\u0633\u0628\u0642" }),
    t({ en: "We confirm the details with you", ar: "\u0645\u0646\u0623\u0643\u062f \u0627\u0644\u062a\u0641\u0627\u0635\u064a\u0644 \u0645\u0639\u0643" }),
  ];

  return (
    <PageLayout>
      <section className="relative overflow-hidden px-6 pb-16 pt-32 text-center">
        <div className="pointer-events-none absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-brand-500/20 blur-3xl" />
        <div className="relative mx-auto max-w-3xl">
          <p className="text-sm font-medium tracking-widest text-accent-300" dir="ltr">
            khawla_dev brand
          </p>
          <h1 className="mt-4 text-4xl font-bold leading-tight text-white md:text-6xl">
            {t({ en: "Gear that keeps up with your ideas", ar: "\u0639\u062f\u0651\u0629 \u0628\u062a\u0644\u062d\u0642 \u0623\u0641\u0643\u0627\u0631\u0643" })}
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-white/70">
            {t({ en: "Designed by a software engineer, for developers and students who like things in order.", ar: "\u0645\u0646 \u062a\u0635\u0645\u064a\u0645 \u0645\u0647\u0646\u062f\u0633\u0629 \u0645\u0639\u0644\u0648\u0645\u0627\u062a\u064a\u0629\u060c \u0644\u0644\u0645\u0628\u0631\u0645\u062c\u064a\u0646 \u0648\u0627\u0644\u0637\u0644\u0627\u0628 \u064a\u0644\u064a \u0628\u064a\u062d\u0628\u0648\u0627 \u0643\u0644 \u0634\u064a \u0645\u0631\u062a\u0628." })}
          </p>
          <a href="#products" className="mt-8 inline-block rounded-full bg-brand-500 px-8 py-3 font-semibold text-white transition hover:scale-105">
            {t({ en: "See the products", ar: "\u0634\u0648\u0641 \u0627\u0644\u0645\u0646\u062a\u062c\u0627\u062a" })}
          </a>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-6xl gap-4 px-6 md:grid-cols-3">
        {features.map((feature) => (
          <div key={feature.title} className="rounded-2xl border border-white/10 p-6">
            <h3 className="font-semibold text-white">{feature.title}</h3>
            <p className="mt-2 text-sm leading-7 text-white/60">{feature.text}</p>
          </div>
        ))}
      </section>

      <section id="products" className="mx-auto w-full max-w-6xl scroll-mt-24 px-6 py-24">
        <h2 className="text-center text-3xl font-bold text-white">
          {t({ en: "The collection", ar: "\u0627\u0644\u0645\u062c\u0645\u0648\u0639\u0629" })}
        </h2>
        <div className="mt-12 flex flex-wrap justify-center gap-8">
          {products.map((product, index) => (
            <article key={index} className="group flex w-full max-w-sm flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/5 transition duration-300 hover:-translate-y-2 hover:border-brand-400/50">
              <div className="flex aspect-[4/5] items-center justify-center overflow-hidden bg-white/5">
                {product.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={product.image} alt={t(product.name)} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                ) : (
                  <span className="text-sm text-white/40">
                    {t({ en: "Image soon", ar: "\u0627\u0644\u0635\u0648\u0631\u0629 \u0642\u0631\u064a\u0628\u0627\u064b" })}
                  </span>
                )}
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-xl font-semibold text-white">{t(product.name)}</h3>
                <p className="mt-2 flex-1 leading-7 text-white/60">{t(product.description)}</p>
                <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                  <span className="text-lg font-bold text-white">{t(product.price)}</span>
                  <Link href={`/contact?item=${encodeURIComponent(t(product.name))}`} className="rounded-full bg-brand-500 px-5 py-2 text-sm font-semibold text-white transition hover:bg-brand-600">
                    {t({ en: "Pre-order", ar: "\u0627\u0637\u0644\u0628 \u0645\u0633\u0628\u0642\u0627\u064b" })}
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-4xl px-6 pb-24 text-center">
        <h2 className="text-3xl font-bold text-white">
          {t({ en: "How to order", ar: "\u0643\u064a\u0641 \u0628\u062a\u0637\u0644\u0628\u061f" })}
        </h2>
        <ol className="mt-10 grid gap-4 md:grid-cols-3">
          {steps.map((step, index) => (
            <li key={step} className="rounded-2xl bg-white/5 p-6">
              <span className="text-3xl font-bold text-accent-300">{index + 1}</span>
              <p className="mt-3 text-white/80">{step}</p>
            </li>
          ))}
        </ol>
        <Link href="/contact" className="mt-12 inline-block rounded-full border border-white/20 px-8 py-3 text-white transition hover:bg-white/10">
          {t({ en: "Have a question? Contact me", ar: "\u0639\u0646\u062f\u0643 \u0633\u0624\u0627\u0644\u061f \u0631\u0627\u0633\u0644\u0646\u064a" })}
        </Link>
      </section>
    </PageLayout>
  );
}

