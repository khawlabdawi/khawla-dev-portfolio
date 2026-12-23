"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import PageLayout from "@/components/PageLayout";
import { useLanguage } from "@/context/LanguageContext";

// Data is stored ONLY in this browser (localStorage), never in the code.
type Item = { id: number; name: string; cost: number; extra: number; price: number; bought: number; sold: number };
type Data = { items: Item[]; expenses: number };

const KEY = "khawla-admin";
const EMPTY = '{"items":[],"expenses":0}';
const listeners = new Set<() => void>();
const subscribe = (cb: () => void) => {
  listeners.add(cb);
  return () => { listeners.delete(cb); };
};
const read = () => localStorage.getItem(KEY) ?? EMPTY;
const save = (data: Data) => {
  localStorage.setItem(KEY, JSON.stringify(data));
  listeners.forEach((cb) => cb());
};
const num = (v: string) => Math.max(0, Number(v) || 0);
const money = (n: number) => "$" + n.toFixed(2);
const blank = { name: "", cost: "", extra: "", price: "", bought: "" };
const box = "rounded-2xl border border-white/10 bg-white/5 p-4";
const field = "w-full rounded-lg border border-white/10 bg-ink-950 px-3 py-2 text-white";
const button = "rounded-full bg-brand-500 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-600";

export default function AdminPage() {
  const { t } = useLanguage();
  const raw = useSyncExternalStore(subscribe, read, () => EMPTY);
  const data = useMemo<Data>(() => JSON.parse(raw), [raw]);
  const [form, setForm] = useState(blank);

  const sum = (f: (i: Item) => number) => data.items.reduce((total, i) => total + f(i), 0);
  const revenue = sum((i) => i.sold * i.price);
  const soldCost = sum((i) => i.sold * (i.cost + i.extra));
  const stockValue = sum((i) => (i.bought - i.sold) * (i.cost + i.extra));
  const net = revenue - soldCost - data.expenses;

  const stats = [
    [t({ en: "Units sold", ar: "\u0627\u0644\u0642\u0637\u0639 \u0627\u0644\u0645\u0628\u0627\u0639\u0629" }), String(sum((i) => i.sold))],
    [t({ en: "Sales", ar: "\u0627\u0644\u0645\u0628\u064a\u0639\u0627\u062a" }), money(revenue)],
    [t({ en: "Cost of sold items", ar: "\u0643\u0644\u0641\u0629 \u0627\u0644\u0645\u0628\u0627\u0639" }), money(soldCost)],
    [t({ en: "Net profit", ar: "\u0635\u0627\u0641\u064a \u0627\u0644\u0631\u0628\u062d" }), money(net)],
    [t({ en: "Money in stock", ar: "\u0645\u0635\u0627\u0631\u064a \u0628\u0627\u0644\u0645\u062e\u0632\u0648\u0646" }), money(stockValue)],
  ];

  const labels = {
    name: t({ en: "Product name", ar: "\u0627\u0633\u0645 \u0627\u0644\u0645\u0646\u062a\u062c" }),
    cost: t({ en: "Wholesale price", ar: "\u0633\u0639\u0631 \u0627\u0644\u062c\u0645\u0644\u0629" }),
    extra: t({ en: "Extra cost per unit", ar: "\u062a\u0643\u0644\u0641\u0629 \u0625\u0636\u0627\u0641\u064a\u0629 \u0644\u0644\u0642\u0637\u0639\u0629" }),
    price: t({ en: "Sale price", ar: "\u0633\u0639\u0631 \u0627\u0644\u0645\u0628\u064a\u0639" }),
    bought: t({ en: "Quantity bought", ar: "\u0627\u0644\u0643\u0645\u064a\u0629 \u0627\u0644\u0645\u0634\u062a\u0631\u0627\u0629" }),
  };

  const add = () => {
    if (!form.name.trim()) return;
    const item: Item = { id: Date.now(), name: form.name.trim(), cost: num(form.cost), extra: num(form.extra), price: num(form.price), bought: num(form.bought), sold: 0 };
    save({ ...data, items: [...data.items, item] });
    setForm(blank);
  };

  const change = (id: number, step: number) =>
    save({ ...data, items: data.items.map((i) => (i.id === id ? { ...i, sold: Math.min(i.bought, Math.max(0, i.sold + step)) } : i)) });

  const remove = (id: number) => {
    if (confirm(t({ en: "Delete this product?", ar: "\u0628\u062f\u0643 \u062a\u062d\u0630\u0641 \u0627\u0644\u0645\u0646\u062a\u062c\u061f" }))) save({ ...data, items: data.items.filter((i) => i.id !== id) });
  };

  const backup = () => {
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([raw], { type: "application/json" }));
    link.download = "khawla-admin-backup.json";
    link.click();
    URL.revokeObjectURL(link.href);
  };

  const restore = async (file?: File) => {
    if (!file) return;
    try {
      const next = JSON.parse(await file.text());
      if (!Array.isArray(next.items)) throw new Error();
      if (confirm(t({ en: "Replace current data?", ar: "\u0628\u062f\u0643 \u062a\u0633\u062a\u0628\u062f\u0644 \u0627\u0644\u0628\u064a\u0627\u0646\u0627\u062a \u0627\u0644\u062d\u0627\u0644\u064a\u0629\u061f" }))) save(next);
    } catch {
      alert(t({ en: "Invalid file", ar: "\u0627\u0644\u0645\u0644\u0641 \u063a\u064a\u0631 \u0635\u0627\u0644\u062d" }));
    }
  };

  return (
    <PageLayout>
      <section className="mx-auto w-full max-w-6xl px-4 pb-24 pt-32">
        <h1 className="text-3xl font-bold text-white">{t({ en: "Store dashboard", ar: "\u0625\u062f\u0627\u0631\u0629 \u0627\u0644\u0645\u062a\u062c\u0631" })}</h1>

        <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-5">
          {stats.map(([label, value]) => (
            <div key={label} className={box}>
              <p className="text-sm text-white/60">{label}</p>
              <p className="mt-2 text-2xl font-bold text-white" dir="ltr">{value}</p>
            </div>
          ))}
        </div>

        <div className={box + " mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-6"}>
          {(Object.keys(blank) as (keyof typeof blank)[]).map((key) => (
            <label key={key} className="text-sm text-white/60">
              {labels[key]}
              <input className={field} type={key === "name" ? "text" : "number"} min="0" value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} />
            </label>
          ))}
          <button type="button" onClick={add} className={button + " self-end"}>{t({ en: "Add product", ar: "\u0625\u0636\u0627\u0641\u0629 \u0627\u0644\u0645\u0646\u062a\u062c" })}</button>
        </div>

        <label className="mt-6 block max-w-xs text-sm text-white/60">
          {t({ en: "General expenses (ads, delivery...)", ar: "\u0645\u0635\u0627\u0631\u064a\u0641 \u0639\u0627\u0645\u0629 (\u0625\u0639\u0644\u0627\u0646\u0627\u062a\u060c \u062a\u0648\u0635\u064a\u0644...)" })}
          <input className={field} type="number" min="0" value={data.expenses || ""} onChange={(e) => save({ ...data, expenses: num(e.target.value) })} />
        </label>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {data.items.map((i) => (
            <article key={i.id} className={box}>
              <h2 className="text-lg font-semibold text-white">{i.name}</h2>
              <p className="mt-2 text-sm text-white/60">
                {t({ en: "Profit per unit", ar: "\u0631\u0628\u062d \u0627\u0644\u0642\u0637\u0639\u0629" })}: <bdi>{money(i.price - i.cost - i.extra)}</bdi>
              </p>
              <p className="text-sm text-white/60">
                {t({ en: "Sold", ar: "\u0627\u0644\u0645\u0628\u0627\u0639" })}: {i.sold} | {t({ en: "Remaining", ar: "\u0627\u0644\u0628\u0627\u0642\u064a" })}: {i.bought - i.sold}
              </p>
              <p className="mt-2 font-bold text-accent-200">
                {t({ en: "Profit so far", ar: "\u0627\u0644\u0631\u0628\u062d \u0644\u0647\u0644\u0623" })}: <bdi>{money(i.sold * (i.price - i.cost - i.extra))}</bdi>
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <button type="button" className={button} onClick={() => change(i.id, 1)}>{t({ en: "Sold one", ar: "\u0628\u0639\u062a \u0642\u0637\u0639\u0629" })}</button>
                <button type="button" className="rounded-full border border-white/20 px-4 py-2 text-sm text-white" onClick={() => change(i.id, -1)}>{t({ en: "Undo", ar: "\u062a\u0631\u0627\u062c\u0639" })}</button>
                <button type="button" className="px-4 py-2 text-sm text-red-400" onClick={() => remove(i.id)}>{t({ en: "Delete", ar: "\u062d\u0630\u0641" })}</button>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <button type="button" className={button} onClick={backup}>{t({ en: "Download backup", ar: "\u062a\u0646\u0632\u064a\u0644 \u0646\u0633\u062e\u0629 \u0627\u062d\u062a\u064a\u0627\u0637\u064a\u0629" })}</button>
          <label className="text-sm text-white/60">
            {t({ en: "Restore backup", ar: "\u0627\u0633\u062a\u0631\u062c\u0627\u0639 \u0646\u0633\u062e\u0629" })}
            <input type="file" accept=".json" className="mt-1 block" onChange={(e) => restore(e.target.files?.[0])} />
          </label>
        </div>
      </section>
    </PageLayout>
  );
}
