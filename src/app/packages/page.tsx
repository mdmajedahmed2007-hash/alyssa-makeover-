import Link from "next/link";
import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import { PACKAGES, PRICE_BOARD, SALON } from "@/lib/data";

export const metadata: Metadata = { title: "ব্রাইডাল প্যাকেজ — Alyssa Makeover", description: "Wedding/Reception, Holud/Engagement ও Akdh/Mehendi প্যাকেজ — Alyssa Makeover, ওয়েস্ট মালিবাগ, ঢাকা।" };

export default function PackagesPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-emerald-deep text-cream">
        <span aria-hidden className="pointer-events-none select-none absolute right-0 -top-12 font-display italic text-[13rem] leading-none text-cream/[0.05]">AM</span>
        <div className="relative mx-auto max-w-7xl px-5 sm:px-6 py-16 lg:py-24">
          <Reveal>
            <p className="text-[12px] font-semibold tracking-[0.3em] uppercase text-gold-soft">Bridal Packages</p>
            <h1 className="mt-2 font-display text-5xl sm:text-6xl font-semibold">ব্রাইডাল <em className="text-gold-soft">প্যাকেজ</em></h1>
            <p className="mt-4 text-cream/85 max-w-2xl text-lg leading-relaxed">তিনটি প্যাকেজে বিয়ের প্রতিটি দিনের সাজ — হলুদ থেকে রিসেপশন। দাম তারিখ ও লুক অনুযায়ী কল বা ইনবক্সে জানানো হয়।</p>
          </Reveal>
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {PACKAGES.map((p, i) => (
              <Reveal key={p.nameEn} delay={i * 90}>
                <article className="h-full overflow-hidden rounded-[1.8rem] bg-ivory text-ink shadow-2xl">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.image} alt={p.nameBn} loading="lazy" className="aspect-[4/3] w-full object-cover object-top" />
                  <div className="p-7">
                    <p className="font-display italic text-2xl text-gold">{p.nameEn}</p>
                    <h2 className="font-display text-3xl font-semibold text-emerald mt-1">{p.nameBn}</h2>
                    <p className="mt-3 text-ink/75 leading-relaxed">{p.text}</p>
                    <p className="mt-4 font-semibold text-emerald">দাম জানতে কল করুন {SALON.phoneDisplay}</p>
                    <Link href="/booking?service=package" className="mt-5 inline-block rounded-full bg-emerald px-7 py-3 font-semibold text-cream hover:bg-emerald-soft">এই প্যাকেজে বুকিং</Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-5xl px-5 sm:px-6 py-16">
        <Reveal>
          <h2 className="text-center font-display text-4xl sm:text-5xl font-semibold text-emerald">প্রকাশিত <em className="text-gold">দাম ও অফার</em></h2>
          <p className="text-center mt-3 text-ink/70">স্যালনের Facebook পেজে প্রকাশিত অফার অনুযায়ী — বুকিংয়ের আগে কল করে যাচাই করুন।</p>
        </Reveal>
        <Reveal>
          <div className="mt-10 overflow-hidden rounded-[1.6rem] bg-ivory shadow-xl border border-gold/40">
            {PRICE_BOARD.map((row, i) => (
              <div key={row.name} className={`flex flex-wrap items-center justify-between gap-2 px-6 py-5 ${i !== PRICE_BOARD.length - 1 ? "border-b border-dashed border-gold/40" : ""}`}>
                <div>
                  <p className="font-semibold text-emerald text-lg">{row.name}</p>
                  <p className="text-sm text-ink/60">{row.note}</p>
                </div>
                <p className="font-display text-3xl font-semibold text-gold">{row.price}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>
    </>
  );
}
