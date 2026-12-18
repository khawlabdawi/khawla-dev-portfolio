"use client";

import { motion } from "framer-motion";
import { Code2, Server, Database as DatabaseIcon, Wrench, Globe } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const SKILL_CATEGORIES = [
  {
    icon: Code2,
    en: "Frontend",
    ar: "\u0627\u0644\u0648\u0627\u062c\u0647\u0627\u062a \u0627\u0644\u0623\u0645\u0627\u0645\u064a\u0629",
    items: ["React", "Next.js", "Tailwind CSS", "JavaScript", "TypeScript"],
  },
  {
    icon: Server,
    en: "Backend",
    ar: "\u0627\u0644\u0648\u0627\u062c\u0647\u0627\u062a \u0627\u0644\u062e\u0644\u0641\u064a\u0629",
    items: ["PHP", "Laravel", "Node.js", "REST APIs"],
  },
  {
    icon: DatabaseIcon,
    en: "Database",
    ar: "\u0642\u0648\u0627\u0639\u062f \u0627\u0644\u0628\u064a\u0627\u0646\u0627\u062a",
    items: ["MySQL", "PostgreSQL", "Redis"],
  },
  {
    icon: Wrench,
    en: "Tools",
    ar: "\u0623\u062f\u0648\u0627\u062a \u0627\u0644\u0639\u0645\u0644",
    items: ["Git", "VS Code", "Postman"],
  },
];

const LANGUAGES = [
  { en: { name: "Arabic", level: "Native" }, ar: { name: "\u0627\u0644\u0639\u0631\u0628\u064a\u0629", level: "\u0627\u0644\u0644\u063a\u0629 \u0627\u0644\u0623\u0645" }, percent: 100 },
  { en: { name: "English", level: "Advanced" }, ar: { name: "\u0627\u0644\u0625\u0646\u062c\u0644\u064a\u0632\u064a\u0629", level: "\u0645\u062a\u0642\u062f\u0645" }, percent: 85 },
  { en: { name: "German", level: "Beginner" }, ar: { name: "\u0627\u0644\u0623\u0644\u0645\u0627\u0646\u064a\u0629", level: "\u0645\u0628\u062a\u062f\u0626" }, percent: 25 },
  { en: { name: "Turkish", level: "Beginner" }, ar: { name: "\u0627\u0644\u062a\u0631\u0643\u064a\u0629", level: "\u0645\u0628\u062a\u062f\u0626" }, percent: 25 },
];

export default function Skills() {
  const { t, lang } = useLanguage();

  return (
    <section id="skills" className="relative mx-auto max-w-6xl px-6 py-28">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5 }}
        className="mx-auto mb-16 max-w-2xl text-center"
      >
        <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          {t({ en: "Skills you can rely on", ar: "\u0645\u0647\u0627\u0631\u0627\u062a \u062a\u0642\u062f\u0631\u064a \u062a\u0639\u062a\u0645\u062f\u064a \u0639\u0644\u064a\u0647\u0627" })}
        </h2>
        <p className="mt-3 text-white/60">
          {t({
            en: "A stack chosen for one reason: it ships reliable products.",
            ar: "\u0645\u062c\u0645\u0648\u0639\u0629 \u062a\u0642\u0646\u064a\u0627\u062a \u0645\u062e\u062a\u0627\u0631\u0629 \u0644\u0633\u0628\u0628 \u0648\u0627\u062d\u062f: \u0628\u062a\u0646\u062a\u062c \u0645\u0634\u0627\u0631\u064a\u0639 \u0645\u0648\u062b\u0648\u0642\u0629.",
          })}
        </p>
      </motion.div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {SKILL_CATEGORIES.map((cat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: i * 0.08 }}
            className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-colors duration-300 hover:border-brand-500/40"
          >
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-500/10">
                <cat.icon className="h-5 w-5 text-brand-400" />
              </div>
              <h3 className="font-medium text-white">{t({ en: cat.en, ar: cat.ar })}</h3>
            </div>

            <div className="flex flex-wrap gap-2">
              {cat.items.map((item, j) => (
                <motion.span
                  key={item}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: i * 0.08 + j * 0.04 }}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-white/70 transition-colors duration-200 hover:border-brand-400/50 hover:text-white"
                >
                  {item}
                </motion.span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-20 flex justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.45 }}
          className="w-full max-w-md"
        >
          <div className="mb-5 flex items-center gap-2.5">
            <Globe className="h-5 w-5 text-brand-400" />
            <h3 className="text-lg font-medium text-white">
              {t({ en: "Languages", ar: "\u0627\u0644\u0644\u063a\u0627\u062a" })}
            </h3>
          </div>

          <div className="space-y-5">
            {LANGUAGES.map((langItem, i) => {
              const l = lang === "ar" ? langItem.ar : langItem.en;
              return (
                <div key={i}>
                  <div className="mb-1.5 flex items-center justify-between text-sm">
                    <span className="text-white">{l.name}</span>
                    <span className="text-white/50">{l.level}</span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/5">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${langItem.percent}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: i * 0.15, ease: "easeOut" }}
                      className="h-full rounded-full bg-gradient-to-r from-brand-600 to-brand-400"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
