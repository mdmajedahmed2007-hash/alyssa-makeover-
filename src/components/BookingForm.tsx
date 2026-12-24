"use client";
import { useState } from "react";
import { SALON, SERVICES } from "@/lib/data";

export default function BookingForm({ initialService = "" }: { initialService?: string }) {
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [service, setService] = useState(initialService);
  const [date, setDate] = useState("");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState<{ ref: string; waUrl: string; summary: string } | null>(null);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const digits = mobile.replace(/[\s-]/g, "").replace(/^\+88/, "");
    if (name.trim().length < 2) return setError("আপনার নাম লিখুন।");
    if (!/^01[3-9]\d{8}$/.test(digits)) return setError("সঠিক ১১ ডিজিটের মোবাইল নম্বর দিন (01 দিয়ে শুরু)।");
    if (!service) return setError("কোন সার্ভিস নিতে চান, বেছে নিন।");
    if (!date) return setError("বুকিংয়ের তারিখ বেছে নিন।");
    setError("");
    const ref = `AM-2026-${Math.floor(10000 + Math.random() * 90000)}`;
    const serviceName = SERVICES.find((s) => s.slug === service)?.nameBn || service;
    const summary = [
      `আসসালামু আলাইকুম, Alyssa Makeover-এ বুকিং করতে চাই।`,
      `রেফারেন্স: ${ref}`,
      `নাম: ${name.trim()}`,
      `মোবাইল: ${digits}`,
      `সার্ভিস: ${serviceName}`,
      `তারিখ: ${date}`,
      note.trim() ? `নোট: ${note.trim()}` : "",
    ].filter(Boolean).join("\n");
    try {
      const prev = JSON.parse(localStorage.getItem("alyssa-bookings") || "[]");
      prev.push({ ref, name: name.trim(), mobile: digits, service, date, note: note.trim(), at: new Date().toISOString() });
      localStorage.setItem("alyssa-bookings", JSON.stringify(prev));
    } catch {}
    const waUrl = `https://wa.me/${SALON.whatsapp}?text=${encodeURIComponent(summary)}`;
    setDone({ ref, waUrl, summary });
    window.open(waUrl, "_blank");
  }

  const inputCls = "w-full rounded-xl border border-emerald/25 bg-white px-4 py-3 text-ink outline-none focus:border-gold focus:ring-2 focus:ring-gold/30";
  const labelCls = "block text-sm font-semibold text-emerald mb-1.5";

  if (done) {
    return (
      <div className="rounded-[1.6rem] border border-gold/50 bg-cream p-6 sm:p-8">
        <p className="font-display italic text-3xl text-emerald">রিকোয়েস্ট তৈরি!</p>
        <p className="mt-2 text-ink/80">
          আপনার বুকিং রেফারেন্স <strong className="text-emerald">{done.ref}</strong>। WhatsApp খুলে গেছে — সেখানে <strong>Send</strong> চাপলেই স্যালনে রিকোয়েস্ট পৌঁছাবে। তারিখ নিশ্চিত হবে স্যালনের জবাবের পর।
        </p>
        <pre className="mt-4 whitespace-pre-wrap rounded-xl bg-white border border-emerald/15 p-4 text-sm text-ink/85 font-body">{done.summary}</pre>
        <div className="mt-5 flex flex-wrap gap-3">
          <a href={done.waUrl} target="_blank" rel="noreferrer" className="rounded-full bg-emerald px-6 py-3 font-semibold text-cream hover:bg-emerald-soft">WhatsApp-এ আবার খুলুন</a>
          <a href={`tel:${SALON.phoneIntl}`} className="rounded-full border border-emerald px-6 py-3 font-semibold text-emerald hover:bg-emerald hover:text-cream">☎ কল করুন {SALON.phoneDisplay}</a>
          <button onClick={() => setDone(null)} className="rounded-full px-4 py-3 font-medium text-emerald underline underline-offset-4">আরেকটি বুকিং</button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="rounded-[1.6rem] border border-gold/40 bg-ivory p-6 sm:p-8 shadow-xl">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="bk-name" className={labelCls}>আপনার নাম *</label>
          <input id="bk-name" className={inputCls} value={name} onChange={(e) => setName(e.target.value)} placeholder="যেমন: ফাতেমা আক্তার" autoComplete="name" />
        </div>
        <div>
          <label htmlFor="bk-mobile" className={labelCls}>মোবাইল নম্বর *</label>
          <input id="bk-mobile" className={inputCls} value={mobile} onChange={(e) => setMobile(e.target.value)} placeholder="01XXXXXXXXX" inputMode="tel" autoComplete="tel" />
        </div>
        <div>
          <label htmlFor="bk-service" className={labelCls}>সার্ভিস *</label>
          <select id="bk-service" className={inputCls} value={service} onChange={(e) => setService(e.target.value)}>
            <option value="">— বেছে নিন —</option>
            {SERVICES.map((s) => (
              <option key={s.slug} value={s.slug}>{s.nameBn} ({s.nameEn})</option>
            ))}
            <option value="package">ব্রাইডাল প্যাকেজ</option>
            <option value="other">অন্যান্য / জানতে চাই</option>
          </select>
        </div>
        <div>
          <label htmlFor="bk-date" className={labelCls}>বুকিংয়ের তারিখ *</label>
          <input id="bk-date" type="date" className={inputCls} value={date} onChange={(e) => setDate(e.target.value)} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="bk-note" className={labelCls}>নোট (ঐচ্ছিক)</label>
          <textarea id="bk-note" className={inputCls} rows={3} value={note} onChange={(e) => setNote(e.target.value)} placeholder="লুকের ধরন, হোম সার্ভিস লাগবে কিনা, বা অন্য কিছু…" />
        </div>
      </div>
      {error && <p role="alert" className="mt-4 rounded-xl bg-red-50 border border-red-200 text-red-700 px-4 py-3 text-sm font-medium">{error}</p>}
      <button type="submit" className="mt-6 w-full rounded-full bg-emerald py-4 text-lg font-semibold text-cream shadow hover:bg-emerald-soft transition-colors">
        WhatsApp-এ বুকিং রিকোয়েস্ট পাঠান
      </button>
      <p className="mt-3 text-center text-[13px] text-ink/60">
        সাবমিট করলে আপনার তথ্যসহ WhatsApp মেসেজ তৈরি হয়ে স্যালনের নম্বরে ({SALON.phoneDisplay}) খুলবে — Send চাপলেই পাঠানো হবে।
      </p>
      <div className="mt-4 flex flex-wrap justify-center gap-3 text-sm font-medium">
        <a href={`tel:${SALON.phoneIntl}`} className="text-emerald underline underline-offset-4">☎ সরাসরি কল করুন</a>
        <a href={SALON.messenger} target="_blank" rel="noreferrer" className="text-emerald underline underline-offset-4">Messenger-এ ইনবক্স করুন</a>
      </div>
    </form>
  );
}
