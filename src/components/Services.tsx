"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  GraduationCap,
  Code2,
  ClipboardCheck,
  Check,
  ArrowRight,
  ArrowLeft,
  MessageSquare,
  FileText,
  Hammer,
  Rocket,
  ChevronDown,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

// Services data: edit the texts to match your offer.
const SERVICES = [
  {
    icon: GraduationCap,
    en: {
      title: "Graduation Projects",
      tagline: "From idea to a finished, defendable project.",
      who: "For students who need a complete project, built from idea to defense.",
      features: [
        "Idea, design & full implementation",
        "Academic documentation included",
        "Presentation slides prepared for you",
        "Support after delivery",
      ],
    },
    ar: {
      title: "\u0645\u0634\u0627\u0631\u064a\u0639 \u062a\u062e\u0631\u062c",
      tagline: "\u0645\u0646 \u0627\u0644\u0641\u0643\u0631\u0629 \u0644\u0645\u0634\u0631\u0648\u0639 \u062c\u0627\u0647\u0632 \u062a\u062f\u0627\u0641\u0639\u064a \u0639\u0646\u0647 \u0628\u062b\u0642\u0629.",
      who: "\u0644\u0644\u0637\u0644\u0627\u0628 \u0627\u0644\u0644\u064a \u0628\u062f\u0647\u0645 \u0645\u0634\u0631\u0648\u0639 \u0645\u062a\u0643\u0627\u0645\u0644\u060c \u0645\u0646 \u0627\u0644\u0641\u0643\u0631\u0629 \u0644\u062d\u062f \u0627\u0644\u0645\u0646\u0627\u0642\u0634\u0629.",
      features: [
        "\u0641\u0643\u0631\u0629 + \u062a\u0635\u0645\u064a\u0645 + \u062a\u0646\u0641\u064a\u0630 \u0643\u0627\u0645\u0644",
        "\u062a\u0648\u062b\u064a\u0642 \u0623\u0643\u0627\u062f\u064a\u0645\u064a \u0645\u062a\u0643\u0627\u0645\u0644",
        "\u0639\u0631\u0636 \u062a\u0642\u062f\u064a\u0645\u064a \u062c\u0627\u0647\u0632",
        "\u062f\u0639\u0645 \u0628\u0639\u062f \u0627\u0644\u062a\u0633\u0644\u064a\u0645",
      ],
    },
  },
  {
    icon: Code2,
    en: {
      title: "Software Development",
      tagline: "A complete product, built to last.",
      who: "For businesses and individuals who need a web product built end to end.",
      features: [
        "Full web applications",
        "Frontend + Backend",
        "Databases & APIs",
        "Deployment & hosting",
      ],
      stack: ["Next.js", "React", "Laravel", "MySQL"],
    },
    ar: {
      title: "\u062a\u0637\u0648\u064a\u0631 \u0628\u0631\u0645\u062c\u064a\u0627\u062a",
      tagline: "\u0645\u0646\u062a\u062c \u0645\u062a\u0643\u0627\u0645\u0644\u060c \u0645\u0628\u0646\u064a \u0644\u064a\u062f\u0648\u0645.",
      who: "\u0644\u0644\u0634\u0631\u0643\u0627\u062a \u0648\u0627\u0644\u0623\u0641\u0631\u0627\u062f \u0627\u0644\u0644\u064a \u0628\u062f\u0647\u0645 \u0645\u0646\u062a\u062c \u0648\u064a\u0628 \u0645\u0628\u0646\u064a \u0645\u0646 \u0627\u0644\u0623\u0644\u0641 \u0644\u0644\u064a\u0627\u0621.",
      features: [
        "\u062a\u0637\u0628\u064a\u0642\u0627\u062a \u0648\u064a\u0628 \u0643\u0627\u0645\u0644\u0629",
        "Frontend + Backend",
        "\u0642\u0648\u0627\u0639\u062f \u0628\u064a\u0627\u0646\u0627\u062a + APIs",
        "\u0646\u0634\u0631 \u0648\u0627\u0633\u062a\u0636\u0627\u0641\u0629",
      ],
      stack: ["Next.js", "React", "Laravel", "MySQL"],
    },
  },
  {
    icon: ClipboardCheck,
    en: {
      title: "Technical Interviews",
      tagline: "Hire the right person, with confidence.",
      who: "For teams hiring developers who need a reliable technical assessment.",
      features: [
        "Structured technical interviews",
        "In-depth skills assessment",
        "Detailed written report",
        "Clear final recommendation",
      ],
    },
    ar: {
      title: "\u0645\u0642\u0627\u0628\u0644\u0627\u062a \u062a\u0642\u0646\u064a\u0629",
      tagline: "\u0648\u0638\u0651\u0641\u064a \u0627\u0644\u0634\u062e\u0635 \u0627\u0644\u0635\u062d\u060c \u0648\u0628\u062b\u0642\u0629 \u062a\u0627\u0645\u0629.",
      who: "\u0644\u0644\u0641\u0631\u0642 \u0627\u0644\u0644\u064a \u0628\u062a\u0648\u0638\u0651\u0641 \u0645\u0637\u0648\u0631\u064a\u0646 \u0648\u0628\u062f\u0647\u0627 \u062a\u0642\u064a\u064a\u0645 \u062a\u0642\u0646\u064a \u0645\u0648\u062b\u0648\u0642.",
      features: [
        "\u0625\u062c\u0631\u0627\u0621 \u0645\u0642\u0627\u0628\u0644\u0627\u062a \u062a\u0642\u0646\u064a\u0629 \u0627\u062d\u062a\u0631\u0627\u0641\u064a\u0629",
        "\u062a\u0642\u064a\u064a\u0645 \u062f\u0642\u064a\u0642 \u0644\u0644\u0645\u0647\u0627\u0631\u0627\u062a",
        "\u062a\u0642\u0631\u064a\u0631 \u0645\u0641\u0635\u0644 \u0645\u0643\u062a\u0648\u0628",
        "\u062a\u0648\u0635\u064a\u0629 \u0646\u0647\u0627\u0626\u064a\u0629 \u0648\u0627\u0636\u062d\u0629",
      ],
    },
  },
];

const STEPS = [
  {
    icon: MessageSquare,
    en: { title: "Tell me about it", text: "Share your idea or requirements through the contact form." },
    ar: { title: "\u0627\u062d\u0643\u064a\u0644\u064a \u0639\u0646 \u0641\u0643\u0631\u062a\u0643", text: "\u0627\u0628\u0639\u062a\u064a\u0644\u064a \u0641\u0643\u0631\u062a\u0643 \u0623\u0648 \u0645\u062a\u0637\u0644\u0628\u0627\u062a\u0643 \u0645\u0646 \u0646\u0645\u0648\u0630\u062c \u0627\u0644\u062a\u0648\u0627\u0635\u0644." },
  },
  {
    icon: FileText,
    en: { title: "Plan & scope", text: "We agree on scope, timeline and price before any work starts." },
    ar: { title: "\u062e\u0637\u0629 \u0648\u0627\u0636\u062d\u0629", text: "\u0645\u0646\u062a\u0641\u0642 \u0639\u0644\u0649 \u0627\u0644\u0646\u0637\u0627\u0642 \u0648\u0627\u0644\u0645\u062f\u0629 \u0648\u0627\u0644\u0633\u0639\u0631 \u0642\u0628\u0644 \u0645\u0627 \u064a\u0628\u062f\u0623 \u0623\u064a \u0634\u063a\u0644." },
  },
  {
    icon: Hammer,
    en: { title: "Build", text: "I build step by step and share progress so you can review as it grows." },
    ar: { title: "\u0627\u0644\u062a\u0646\u0641\u064a\u0630", text: "\u0628\u0646\u0641\u0651\u0630 \u062e\u0637\u0648\u0629 \u062e\u0637\u0648\u0629\u060c \u0648\u0628\u0634\u0627\u0631\u0643\u0643 \u0627\u0644\u062a\u0642\u062f\u0645 \u0644\u062a\u0631\u0627\u062c\u0639\u064a \u0623\u0648\u0644 \u0628\u0623\u0648\u0644." },
  },
  {
    icon: Rocket,
    en: { title: "Deliver & support", text: "Handover, deployment and follow-up support." },
    ar: { title: "\u062a\u0633\u0644\u064a\u0645 \u0648\u062f\u0639\u0645", text: "\u062a\u0633\u0644\u064a\u0645 \u0648\u0646\u0634\u0631 \u0648\u062f\u0639\u0645 \u0628\u0639\u062f \u0627\u0644\u062a\u0633\u0644\u064a\u0645." },
  },
];

const FAQS = [
  {
    en: {
      q: "How do I get a quote?",
      a: "Send a short description of what you need through the contact form. I will reply with questions or a proposal.",
    },
    ar: {
      q: "\u0643\u064a\u0641 \u0628\u062d\u0635\u0644 \u0639\u0644\u0649 \u0639\u0631\u0636 \u0633\u0639\u0631\u061f",
      a: "\u0627\u0628\u0639\u062a\u064a \u0648\u0635\u0641 \u0645\u062e\u062a\u0635\u0631 \u0644\u0637\u0644\u0628\u0643 \u0645\u0646 \u0646\u0645\u0648\u0630\u062c \u0627\u0644\u062a\u0648\u0627\u0635\u0644\u060c \u0648\u0628\u0631\u062f \u0639\u0644\u064a\u0643\u064a \u0628\u0623\u0633\u0626\u0644\u0629 \u0623\u0648 \u0628\u0639\u0631\u0636 \u0645\u0642\u062a\u0631\u062d.",
    },
  },
  {
    en: {
      q: "Which technologies do you work with?",
      a: "React, Next.js, TypeScript and Tailwind CSS on the frontend; PHP, Laravel and Node.js on the backend; MySQL, PostgreSQL and Redis for data.",
    },
    ar: {
      q: "\u0645\u0627 \u0647\u064a \u0627\u0644\u062a\u0642\u0646\u064a\u0627\u062a \u0627\u0644\u0644\u064a \u0628\u062a\u0634\u062a\u063a\u0644\u064a \u0641\u064a\u0647\u0627\u061f",
      a: "React \u0648Next.js \u0648TypeScript \u0648Tailwind CSS \u0628\u0627\u0644\u0648\u0627\u062c\u0647\u0627\u062a\u061b PHP \u0648Laravel \u0648Node.js \u0628\u0627\u0644\u062e\u0644\u0641\u064a\u0629\u061b \u0648MySQL \u0648PostgreSQL \u0648Redis \u0644\u0642\u0648\u0627\u0639\u062f \u0627\u0644\u0628\u064a\u0627\u0646\u0627\u062a.",
    },
  },
  {
    en: {
      q: "Can I see previous work?",
      a: "Yes. The Projects page includes a live e-commerce platform you can open and try.",
    },
    ar: {
      q: "\u0641\u064a\u0646\u064a \u0634\u0648\u0641 \u0623\u0639\u0645\u0627\u0644 \u0633\u0627\u0628\u0642\u0629\u061f",
      a: "\u0623\u0643\u064a\u062f. \u0635\u0641\u062d\u0629 \u0627\u0644\u0645\u0634\u0627\u0631\u064a\u0639 \u0641\u064a\u0647\u0627 \u0645\u0646\u0635\u0629 \u062a\u062c\u0627\u0631\u0629 \u0625\u0644\u0643\u062a\u0631\u0648\u0646\u064a\u0629 \u0634\u063a\u0651\u0627\u0644\u0629 \u0641\u064a\u0643 \u062a\u0641\u062a\u062d\u064a\u0647\u0627 \u0648\u062a\u062c\u0631\u0628\u064a\u0647\u0627.",
    },
  },
  {
    en: {
      q: "Which languages can we communicate in?",
      a: "Arabic and English.",
    },
    ar: {
      q: "\u0628\u0623\u064a \u0644\u063a\u0629 \u0645\u0646\u062a\u0648\u0627\u0635\u0644\u061f",
      a: "\u0628\u0627\u0644\u0639\u0631\u0628\u064a \u0623\u0648 \u0628\u0627\u0644\u0625\u0646\u062c\u0644\u064a\u0632\u064a.",
    },
  },
];

export default function Services() {
  const { t, lang } = useLanguage();
  const ArrowIcon = lang === "ar" ? ArrowLeft : ArrowRight;

  return (
    <section id="services" className="relative mx-auto max-w-6xl px-6 py-28">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5 }}
        className="mx-auto mb-16 max-w-2xl text-center"
      >
        <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          {t({ en: "What I can build for you", ar: "\u0634\u0648 \u0645\u0645\u0643\u0646 \u0623\u0628\u0646\u064a\u0644\u0643" })}
        </h2>
        <p className="mt-3 text-white/60">
          {t({
            en: "Three services, one promise: quality work, delivered on time.",
            ar: "\u062b\u0644\u0627\u062b \u062e\u062f\u0645\u0627\u062a\u060c \u0648\u0648\u0639\u062f \u0648\u0627\u062d\u062f: \u0634\u063a\u0644 \u0645\u062a\u0642\u0646\u060c \u0628\u064a\u0648\u0635\u0644\u0643 \u0628\u0627\u0644\u0648\u0642\u062a \u0627\u0644\u0645\u062d\u062f\u062f.",
          })}
        </p>
      </motion.div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((service, i) => {
          const content = lang === "ar" ? service.ar : service.en;
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="group relative flex flex-col rounded-2xl border border-brand-500/30 bg-gradient-to-b from-brand-500/10 to-transparent p-7 transition-all duration-300 hover:border-brand-400 hover:shadow-[0_0_30px_rgba(30,115,179,0.35)]"
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-brand-500/10">
                <service.icon className="h-5 w-5 text-brand-400" />
              </div>

              <h3 className="text-lg font-medium text-white">{content.title}</h3>
              <p className="mt-1 text-sm text-white/50">{content.tagline}</p>

              <p className="mt-4 rounded-lg bg-white/[0.04] px-3 py-2 text-xs leading-relaxed text-white/60">
                {content.who}
              </p>

              <ul className="mt-5 space-y-2.5">
                {content.features.map((feature, j) => (
                  <li key={j} className="flex items-start gap-2 text-sm text-white/70">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
                    {feature}
                  </li>
                ))}
              </ul>

              {"stack" in content && content.stack && (
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {content.stack.map((s) => (
                    <span
                      key={s}
                      className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-white/60"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              )}

              <Link
                href={`/contact?item=${encodeURIComponent(content.title)}`}
                className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-medium text-brand-400 transition-all duration-200 group-hover:gap-2.5 group-hover:text-brand-300"
              >
                {t({ en: "Request a quote", ar: "\u0627\u0637\u0644\u0628 \u0639\u0631\u0636 \u0633\u0639\u0631" })}
                <ArrowIcon className="h-4 w-4" />
              </Link>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-24">
        <motion.h3
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.45 }}
          className="mb-10 text-center text-2xl font-semibold text-white"
        >
          {t({ en: "How we work together", ar: "\u0643\u064a\u0641 \u0645\u0646\u0634\u062a\u063a\u0644 \u0633\u0648\u0627" })}
        </motion.h3>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, i) => {
            const c = lang === "ar" ? step.ar : step.en;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="rounded-2xl border border-brand-500/30 bg-gradient-to-b from-brand-500/10 to-transparent p-6"
              >
                <div className="mb-3 flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-500/10">
                    <step.icon className="h-4 w-4 text-brand-400" />
                  </span>
                  <span className="text-xs font-medium text-white/40">0{i + 1}</span>
                </div>
                <h4 className="font-medium text-white">{c.title}</h4>
                <p className="mt-1.5 text-sm leading-relaxed text-white/60">{c.text}</p>
              </motion.div>
            );
          })}
        </div>
      </div>

      <div className="mx-auto mt-24 max-w-3xl">
        <motion.h3
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.45 }}
          className="mb-8 text-center text-2xl font-semibold text-white"
        >
          {t({ en: "Common questions", ar: "\u0623\u0633\u0626\u0644\u0629 \u0634\u0627\u0626\u0639\u0629" })}
        </motion.h3>

        <div className="space-y-3">
          {FAQS.map((item, i) => {
            const c = lang === "ar" ? item.ar : item.en;
            return (
              <details
                key={i}
                className="group rounded-xl border border-white/10 bg-white/[0.03] px-5 py-4 transition-colors open:border-brand-500/30"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-medium text-white [&::-webkit-details-marker]:hidden">
                  {c.q}
                  <ChevronDown className="h-4 w-4 shrink-0 text-white/50 transition-transform duration-200 group-open:rotate-180" />
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-white/60">{c.a}</p>
              </details>
            );
          })}
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5 }}
        className="relative mt-24 overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-brand-600/20 via-ink-900 to-ink-950 p-10 text-center sm:p-14"
      >
        <h3 className="text-2xl font-semibold text-white sm:text-3xl">
          {t({ en: "Got a project in mind?", ar: "\u0639\u0646\u062f\u0643 \u0645\u0634\u0631\u0648\u0639 \u0641\u064a \u0628\u0627\u0644\u0643\u061f" })}
        </h3>
        <p className="mx-auto mt-3 max-w-md text-white/60">
          {t({
            en: "Tell me about it and let's turn it into a clear plan.",
            ar: "\u0627\u062d\u0643\u064a\u0644\u064a \u0639\u0646\u0647\u060c \u0648\u062e\u0644\u064a\u0646\u0627 \u0646\u062d\u0648\u0651\u0644\u0647 \u0644\u062e\u0637\u0629 \u0648\u0627\u0636\u062d\u0629.",
          })}
        </p>
        <Link
          href="/contact"
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-brand-500 px-7 py-3 text-sm font-medium text-white transition-colors duration-200 hover:bg-brand-600"
        >
          {t({ en: "Let's get started", ar: "\u064a\u0644\u0627 \u0646\u0628\u062f\u0623" })}
          <ArrowIcon className="h-4 w-4" />
        </Link>
      </motion.div>
    </section>
  );
}
