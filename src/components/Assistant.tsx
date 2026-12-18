"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send, Loader2, Sparkles } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

type Message = { role: "user" | "assistant"; content: string };

export default function Assistant() {
  const { t, lang } = useLanguage();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const greeting = t({
    en: "Hi! I'm Khawla's assistant. Ask me about her skills, her project, or her services.",
    ar: "أهلاً! أنا المساعد الذكي لخولة. اسألني عن خبرتها، مشروعها، أو خدماتها.",
  });

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading]);

  async function sendMessage() {
    const text = input.trim();
    if (!text || loading) return;

    const nextMessages: Message[] = [...messages, { role: "user", content: text }];
    setMessages(nextMessages);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages }),
      });
      const data = await res.json();

      if (!res.ok || !data.reply) throw new Error(data.error || "Failed");

      setMessages((prev) => [...prev, { role: "assistant", content: data.reply }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: t({
            en: "Sorry, something went wrong. Please try again or use the contact form.",
            ar: "عذراً، صار في خطأ. جربي مرة ثانية أو استخدمي فورم التواصل.",
          }),
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  }

  return (
    <>
      {/* زر الفتح العائم */}
      <motion.button
        onClick={() => setOpen((o) => !o)}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.5 }}
        aria-label="Open assistant"
        className="fixed bottom-6 end-6 z-50 flex h-14 w-14 items-center justify-center rounded-full
                   bg-brand-500 text-white shadow-[0_8px_24px_rgba(30,115,179,0.5)]
                   transition-colors duration-200 hover:bg-brand-600"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={open ? "close" : "chat"}
            initial={{ opacity: 0, rotate: -45 }}
            animate={{ opacity: 1, rotate: 0 }}
            exit={{ opacity: 0, rotate: 45 }}
            transition={{ duration: 0.15 }}
          >
            {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
          </motion.span>
        </AnimatePresence>
      </motion.button>

      {/* نافذة الدردشة */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-24 end-6 z-50 flex h-[28rem] w-[22rem] max-w-[calc(100vw-3rem)]
                       flex-col overflow-hidden rounded-2xl border border-white/10 bg-ink-900
                       shadow-[0_20px_60px_rgba(0,0,0,0.5)] backdrop-blur-xl"
          >
            {/* الهيدر */}
            <div className="flex items-center gap-2.5 border-b border-white/10 bg-white/[0.03] px-4 py-3.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-500/15">
                <Sparkles className="h-4 w-4 text-brand-400" />
              </div>
              <div>
                <p className="text-sm font-medium text-white">
                  {t({ en: "Khawla's Assistant", ar: "مساعد خولة الذكي" })}
                </p>
                <p className="text-xs text-white/40">
                  {t({ en: "Usually replies instantly", ar: "بيرد فوراً" })}
                </p>
              </div>
            </div>

            {/* الرسائل */}
            <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
              <div className="max-w-[85%] rounded-2xl rounded-ss-sm bg-white/5 px-3.5 py-2.5 text-sm text-white/80">
                {greeting}
              </div>

              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                    m.role === "user"
                      ? "ms-auto rounded-ee-sm bg-brand-500 text-white"
                      : "rounded-ss-sm bg-white/5 text-white/80"
                  }`}
                >
                  {m.content}
                </div>
              ))}

              {loading && (
                <div className="flex w-fit items-center gap-1.5 rounded-2xl rounded-ss-sm bg-white/5 px-3.5 py-2.5">
                  <Loader2 className="h-3.5 w-3.5 animate-spin text-white/50" />
                  <span className="text-xs text-white/40">
                    {t({ en: "Typing...", ar: "بيكتب..." })}
                  </span>
                </div>
              )}
            </div>

            {/* حقل الإدخال */}
            <div className="flex items-end gap-2 border-t border-white/10 p-3">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                rows={1}
                placeholder={t({ en: "Ask about Khawla...", ar: "اسأل عن خولة..." })}
                className="max-h-24 flex-1 resize-none rounded-xl border border-white/10 bg-white/5
                           px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 outline-none
                           transition-colors duration-200 focus:border-brand-500/60"
              />
              <button
                onClick={sendMessage}
                disabled={!input.trim() || loading}
                aria-label="Send"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-500
                           text-white transition-colors duration-200 hover:bg-brand-600
                           disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

