import Link from "next/link";
import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import { FAQS, SALON } from "@/lib/data";

export const metadata: Metadata = { title: "সাধারণ জিজ্ঞাসা — Alyssa Makeover", description: "বুকিং, দাম, হোম সার্ভিস ও ব্রাইডাল লুক নিয়ে সাধারণ প্রশ্নের উত্তর — Alyssa Makeover, ওয়েস্ট মালিবাগ, ঢাকা।" };

export default function FaqPage() {
  return (
    <section className="mx-auto max-w-4xl px-5 sm:px-6 py-14 lg:py-20">
      <Reveal>
        <p className="text-[12px] font-semibold tracking-[0.3em] uppercase text-gold">FAQ</p>
        <h1 className="mt-2 font-display text-5xl sm:text-6xl font-semibold text-emerald">সাধারণ <em className="text-gold">জিজ্ঞাসা</em></h1>
      </Reveal>
      <div className="mt-10 space-y-4">
        {FAQS.map((f, i) => (
          <Reveal key={f.q} delay={i * 50}>
            <details className="group rounded-[1.4rem] border border-gold/40 bg-ivory px-6 py-5 shadow open:shadow-xl" open={i === 0}>
              <summary className="cursor-pointer list-none font-semibold text-emerald text-lg flex justify-between gap-4">
                {f.q}
                <span className="text-gold transition-transform group-open:rotate-45 text-2xl leading-none">+</span>
              </summary>
              <p className="mt-3 text-ink/80 leading-relaxed">{f.a}</p>
            </details>
          </Reveal>
        ))}
      </div>
      <Reveal>
        <div className="mt-12 rounded-[1.8rem] bg-emerald text-cream p-8 sm:p-10 text-center">
          <p className="font-display italic text-3xl text-gold-soft">আরও কিছু জানতে চান?</p>
          <p className="mt-2 text-cream/85">কল করুন {SALON.phoneDisplay} অথবা বুকিং ফর্মে রিকোয়েস্ট পাঠান।</p>
          <Link href="/booking" className="mt-6 inline-block rounded-full bg-gold px-8 py-3.5 font-semibold text-emerald-deep hover:bg-gold-soft">বুকিং করুন</Link>
        </div>
      </Reveal>
    </section>
  );
}
