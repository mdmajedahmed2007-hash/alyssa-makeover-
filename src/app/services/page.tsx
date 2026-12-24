import Link from "next/link";
import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import { SERVICES } from "@/lib/data";

export const metadata: Metadata = { title: "সার্ভিস — Alyssa Makeover", description: "ব্রাইডাল, রিসেপশন, হলুদ, আকদ, পার্টি মেকআপ, হেয়ার সার্ভিস, ফেসিয়াল ও মেহেন্দি — Alyssa Makeover, ওয়েস্ট মালিবাগ, ঢাকা।" };

export default function ServicesPage() {
  return (
    <section className="mx-auto max-w-7xl px-5 sm:px-6 py-14 lg:py-20">
      <Reveal>
        <p className="text-[12px] font-semibold tracking-[0.3em] uppercase text-gold">Our Services</p>
        <h1 className="mt-2 font-display text-5xl sm:text-6xl font-semibold text-emerald">সব <em className="text-gold">সার্ভিস</em></h1>
        <p className="mt-4 text-ink/70 max-w-2xl leading-relaxed">বিয়ের সাজ থেকে চুল ও ত্বকের যত্ন — প্রতিটি সার্ভিসের বিস্তারিত ও প্রকাশিত দাম নিচে। পছন্দের সার্ভিসে সরাসরি বুকিং করা যাবে।</p>
      </Reveal>
      <div className="mt-12 space-y-6">
        {SERVICES.map((s, i) => (
          <Reveal key={s.slug} delay={40}>
            <article className={`grid md:grid-cols-5 overflow-hidden rounded-[1.8rem] bg-ivory border border-gold/35 shadow hover:shadow-2xl transition-shadow`}>
              <Link href={`/services/${s.slug}`} className={`relative block overflow-hidden md:col-span-2 ${i % 2 ? "md:order-2" : ""}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={s.image} alt={s.nameBn} loading="lazy" className="h-64 md:h-full w-full object-cover object-top hover:scale-105 transition-transform duration-700" />
                <span className="absolute top-4 left-4 rounded-full bg-emerald-deep/85 text-gold-soft text-[11px] font-semibold tracking-widest uppercase px-3 py-1">{s.tag}</span>
              </Link>
              <div className="md:col-span-3 p-7 sm:p-9 flex flex-col justify-center">
                <p className="text-[11px] tracking-[0.25em] uppercase text-gold font-semibold">{s.nameEn}</p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-emerald mt-1">{s.nameBn}</h2>
                <p className="mt-3 text-ink/75 leading-relaxed">{s.short}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {s.includes.map((inc) => (
                    <li key={inc} className="rounded-full bg-emerald-pale text-emerald text-[13px] font-medium px-3.5 py-1.5">{inc}</li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <span className="font-semibold text-gold">{s.priceNote}</span>
                  <span className="flex-1" />
                  <Link href={`/services/${s.slug}`} className="rounded-full border border-emerald/40 px-5 py-2.5 text-sm font-semibold text-emerald hover:bg-emerald hover:text-cream">বিস্তারিত</Link>
                  <Link href={`/booking?service=${s.slug}`} className="rounded-full bg-emerald px-6 py-2.5 text-sm font-semibold text-cream hover:bg-emerald-soft">বুক করুন</Link>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
