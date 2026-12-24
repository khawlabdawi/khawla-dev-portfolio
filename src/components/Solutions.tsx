"use client";

import Link from "next/link";
import { CheckCircle2, Fingerprint, QrCode } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const FEATURES = [
  { en: "Share your contact details easily", ar: "\u0645\u0634\u0627\u0631\u0643\u0629 \u0645\u0639\u0644\u0648\u0645\u0627\u062a \u0627\u0644\u062a\u0648\u0627\u0635\u0644 \u0628\u0633\u0647\u0648\u0644\u0629" },
  { en: "Help customers reach your services", ar: "\u062a\u0633\u0647\u064a\u0644 \u0648\u0635\u0648\u0644 \u0627\u0644\u0639\u0645\u0644\u0627\u0621 \u0644\u062e\u062f\u0645\u0627\u062a\u0643" },
  { en: "A simple, fast experience", ar: "\u062a\u062c\u0631\u0628\u0629 \u0627\u0633\u062a\u062e\u062f\u0627\u0645 \u0628\u0633\u064a\u0637\u0629 \u0648\u0633\u0631\u064a\u0639\u0629" },
];

export default function Solutions() {
  const { t } = useLanguage();

  return (
    <section className="mx-auto grid w-full max-w-6xl items-center gap-12 px-6 pb-24 lg:grid-cols-2">
      <div className="grid grid-cols-2 gap-4 rounded-3xl border border-brand-500/30 bg-gradient-to-br from-brand-600/30 to-ink-950 p-8">
        {[{ Icon: Fingerprint, label: "NFC" }, { Icon: QrCode, label: "QR CODE" }].map(({ Icon, label }) => (
          <div key={label} className="flex aspect-square flex-col items-center justify-center rounded-2xl border border-brand-500/30 bg-ink-950/80">
            <Icon className="h-14 w-14 text-accent-300" />
            <p className="mt-4 text-sm font-semibold text-white">{label}</p>
          </div>
        ))}
      </div>

      <div>
        <p className="text-xs font-semibold tracking-widest text-accent-300">{t({ en: "COMING SOON", ar: "\u0642\u0631\u064a\u0628\u0627\u064b" })}</p>
        <h2 className="mt-3 text-3xl font-bold text-white">{t({ en: "Smart solutions for your business", ar: "\u062d\u0644\u0648\u0644 \u0630\u0643\u064a\u0629 \u0644\u0623\u0639\u0645\u0627\u0644\u0643" })}</h2>
        <ul className="mt-6 space-y-4">
          {FEATURES.map((f) => (
            <li key={f.en} className="flex items-center gap-3 text-sm text-gray-300">
              <CheckCircle2 className="h-5 w-5 shrink-0 text-accent-300" />
              {t(f)}
            </li>
          ))}
        </ul>
        <Link href="/contact?item=NFC%20%2F%20QR" className="mt-8 inline-block rounded-xl bg-brand-500 px-7 py-3 font-medium text-white hover:bg-brand-600">
          {t({ en: "Ask about it", ar: "\u0627\u0633\u062a\u0641\u0633\u0631 \u0639\u0646\u0647\u0627" })}
        </Link>
      </div>
    </section>
  );
}
