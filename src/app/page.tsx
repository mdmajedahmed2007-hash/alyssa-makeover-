import Link from "next/link";
import Reveal from "@/components/Reveal";
import ReelCard from "@/components/ReelCard";
import { SALON, SERVICES, PACKAGES, LOOKS, REELS, PRICE_BOARD } from "@/lib/data";

const MARQUEE = ["Bridal Makeover", "Reception Glam", "Holud · Engagement", "Akdh · Mehendi", "Party Makeover", "Hair Colour & Botox", "BB Glow Facial", "Home Service"];

function SectionHead({ kicker, title, sub }: { kicker: string; title: React.ReactNode; sub?: string }) {
  return (
    <Reveal>
      <p className="text-[12px] font-semibold tracking-[0.3em] uppercase text-gold">{kicker}</p>
      <h2 className="mt-2 font-display text-4xl sm:text-5xl font-semibold text-emerald leading-tight">{title}</h2>
      {sub && <p className="mt-3 text-ink/70 max-w-2xl leading-relaxed">{sub}</p>}
    </Reveal>
  );
}

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-emerald-deep text-cream">
        <span aria-hidden className="pointer-events-none select-none absolute -left-6 top-6 font-display italic text-[16rem] leading-none text-cream/[0.05]">AM</span>
        <span aria-hidden className="pointer-events-none select-none absolute right-4 top-1/3 hidden lg:block [writing-mode:vertical-rl] tracking-[0.5em] text-[11px] uppercase text-gold-soft/60">A Luxury Beauty Salon · West Malibagh</span>
        <div className="relative mx-auto max-w-7xl px-5 sm:px-6 pt-12 pb-16 lg:pt-20 lg:pb-24 grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <p className="text-[12px] font-semibold tracking-[0.35em] uppercase text-gold-soft">✦ ওয়েস্ট মালিবাগ · ঢাকা</p>
            <h1 className="mt-4 font-display text-5xl sm:text-6xl xl:text-7xl font-semibold leading-[1.05]">
              আপনার বিশেষ দিন<br />
              হোক <em className="text-gold-soft">আরও বিশেষ</em>
            </h1>
            <p className="mt-5 text-cream/85 text-lg leading-relaxed max-w-xl">
              Alyssa Makeover — ব্রাইডাল, রিসেপশন, হলুদ, পার্টি মেকআপের পাশাপাশি ফেসিয়াল ও চুলের সব সার্ভিস। সফট কাবিন লুক থেকে গ্ল্যাম — সব ধাঁচের সাজ এক ঠিকানায়।
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/booking" className="rounded-full bg-gold px-7 py-3.5 font-semibold text-emerald-deep shadow-lg hover:bg-gold-soft transition-colors">বুকিং করুন</Link>
              <Link href="/gallery" className="rounded-full border border-cream/40 px-7 py-3.5 font-semibold text-cream hover:bg-cream hover:text-emerald-deep transition-colors">ব্রাইডদের ছবি দেখুন</Link>
            </div>
            <dl className="mt-10 grid grid-cols-3 max-w-lg divide-x divide-cream/20 border-y border-cream/20 py-5 text-center sm:text-left">
              <div className="px-2"><dt className="sr-only">Facebook ফলোয়ার</dt><dd className="font-display text-3xl text-gold-soft">33K</dd><dd className="text-xs text-cream/70 mt-0.5">Facebook ফলোয়ার</dd></div>
              <div className="px-2"><dt className="sr-only">ব্রাইডাল লুক</dt><dd className="font-display text-3xl text-gold-soft">সব ধাঁচ</dd><dd className="text-xs text-cream/70 mt-0.5">কাবিন · হিন্দু · বৌদ্ধ</dd></div>
              <div className="px-2"><dt className="sr-only">হোম সার্ভিস</dt><dd className="font-display text-3xl text-gold-soft">হোম</dd><dd className="text-xs text-cream/70 mt-0.5">সার্ভিসের সুবিধা</dd></div>
            </dl>
          </Reveal>
          <Reveal delay={120}>
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="arch gold-frame overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/reception-bride.webp" alt="Alyssa Makeover-এর রিসেপশন ব্রাইডাল লুক" className="aspect-[4/5] w-full object-cover" />
              </div>
              <div className="animate-floaty absolute -left-3 sm:-left-8 bottom-10 rounded-2xl bg-ivory text-emerald px-5 py-4 shadow-2xl">
                <p className="font-display italic text-2xl leading-none">Party Makeover</p>
                <p className="text-sm text-ink/70 mt-1">৳২,৫০০–৬,০০০ · অফারে ১০–২৫% ছাড়</p>
              </div>
              <div className="absolute -right-2 sm:-right-5 top-8 rounded-full bg-gold text-emerald-deep text-xs font-bold tracking-wide px-4 py-2 shadow-lg rotate-3">
                ✦ A Luxury Beauty Salon
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="bg-cream border-y border-gold/40 overflow-hidden py-3" aria-hidden>
        <div className="animate-marquee flex w-max gap-10 whitespace-nowrap font-display italic text-xl text-emerald">
          {[...MARQUEE, ...MARQUEE].map((m, i) => (
            <span key={i} className="flex items-center gap-10">{m}<span className="text-gold text-sm">✦</span></span>
          ))}
        </div>
      </div>

      {/* LOOKS FOR EVERY TRADITION */}
      <section className="mx-auto max-w-7xl px-5 sm:px-6 py-16 lg:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHead kicker="Bridal Looks" title={<>সব ঐতিহ্যের <em className="text-gold">ব্রাইডাল লুক</em></>} sub="মুসলিম কাবিন, হিন্দু মুকুট, বৌদ্ধ মুকুট, পাকিস্তানি ধাঁচ — যে লুকই চান, যত্নে সাজানো হয়। ছবিগুলো স্যালনের নিজের কাজ।" />
          <Link href="/gallery" className="font-semibold text-emerald underline underline-offset-4 hover:text-gold">সব ছবি দেখুন →</Link>
        </div>
        <div className="mt-10 grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {LOOKS.map((l, i) => (
            <Reveal key={l.image} delay={(i % 3) * 90} className={i % 3 === 1 ? "lg:translate-y-8" : ""}>
              <Link href="/booking" className="group relative block overflow-hidden arch shadow-lg">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={l.image} alt={l.titleBn} loading="lazy" className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-emerald-deep/90 via-emerald-deep/30 to-transparent px-5 pt-14 pb-5 text-cream">
                  <span className="block text-[11px] tracking-[0.25em] uppercase text-gold-soft">{l.titleEn}</span>
                  <span className="block font-display text-2xl mt-0.5">{l.titleBn}</span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-cream/60 border-y border-gold/30">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 py-16 lg:py-24">
          <SectionHead kicker="Our Services" title={<>সাজের <em className="text-gold">সব সার্ভিস</em> এক জায়গায়</>} sub="মেকআপ, ফেসিয়াল, হেয়ার কালারসহ চুলের সব সার্ভিস, মেহেন্দি ও শাড়ি ড্রেপিং — আলাদা আলাদা জায়গায় ছুটতে হবে না।" />
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SERVICES.map((s, i) => (
              <Reveal key={s.slug} delay={(i % 4) * 70}>
                <article className="group h-full overflow-hidden rounded-[1.6rem] bg-ivory shadow hover:shadow-2xl transition-shadow">
                  <Link href={`/services/${s.slug}`} className="block relative overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={s.image} alt={s.nameBn} loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    <span className="absolute top-3 left-3 rounded-full bg-emerald-deep/85 text-gold-soft text-[11px] font-semibold tracking-widest uppercase px-3 py-1">{s.tag}</span>
                  </Link>
                  <div className="p-5">
                    <p className="text-[11px] tracking-[0.25em] uppercase text-gold font-semibold">{s.nameEn}</p>
                    <h3 className="font-display text-2xl font-semibold text-emerald mt-1">{s.nameBn}</h3>
                    <p className="mt-2 text-sm text-ink/70 leading-relaxed">{s.short}</p>
                    <p className="mt-3 text-sm font-semibold text-emerald">{s.priceNote}</p>
                    <div className="mt-4 flex gap-2">
                      <Link href={`/booking?service=${s.slug}`} className="rounded-full bg-emerald px-5 py-2.5 text-sm font-semibold text-cream hover:bg-emerald-soft">বুক করুন</Link>
                      <Link href={`/services/${s.slug}`} className="rounded-full border border-emerald/30 px-5 py-2.5 text-sm font-semibold text-emerald hover:bg-emerald hover:text-cream">বিস্তারিত</Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PACKAGES */}
      <section className="relative overflow-hidden bg-emerald text-cream">
        <span aria-hidden className="pointer-events-none select-none absolute right-0 -top-10 font-display italic text-[13rem] leading-none text-cream/[0.05]">AM</span>
        <div className="relative mx-auto max-w-7xl px-5 sm:px-6 py-16 lg:py-24">
          <Reveal>
            <p className="text-[12px] font-semibold tracking-[0.3em] uppercase text-gold-soft">Bridal Packages</p>
            <h2 className="mt-2 font-display text-4xl sm:text-5xl font-semibold">তিনটি <em className="text-gold-soft">ব্রাইডাল প্যাকেজ</em></h2>
            <p className="mt-3 text-cream/80 max-w-2xl">প্যাকেজের দাম তারিখ অনুযায়ী কল বা ইনবক্সে জানানো হয় — আপনার দিনটি ধরে রাখতে আগেই বুক করুন।</p>
          </Reveal>
          <div className="mt-10 grid md:grid-cols-3 gap-5">
            {PACKAGES.map((p, i) => (
              <Reveal key={p.nameEn} delay={i * 90}>
                <article className="h-full overflow-hidden rounded-[1.6rem] bg-emerald-deep border border-gold/35 shadow-2xl">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.image} alt={p.nameBn} loading="lazy" className="aspect-[16/10] w-full object-cover object-top" />
                  <div className="p-6">
                    <p className="font-display italic text-2xl text-gold-soft">{p.nameEn}</p>
                    <h3 className="font-semibold text-lg mt-1">{p.nameBn}</h3>
                    <p className="mt-2 text-sm text-cream/80 leading-relaxed">{p.text}</p>
                    <Link href="/booking?service=package" className="mt-5 inline-block rounded-full bg-gold px-6 py-3 font-semibold text-emerald-deep hover:bg-gold-soft">এই প্যাকেজে বুকিং</Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* HAIR + FACIAL SPLIT */}
      <section className="mx-auto max-w-7xl px-5 sm:px-6 py-16 lg:py-24 grid lg:grid-cols-2 gap-10 items-center">
        <Reveal>
          <div className="relative">
            <div className="overflow-hidden rounded-[2rem] shadow-2xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/cover-bride.webp" alt="শ্যাম্পেইন ব্রাইডাল লুক — Alyssa Makeover" loading="lazy" className="aspect-[3/2] w-full object-cover" />
            </div>
            <div className="absolute -bottom-6 left-5 rounded-2xl bg-emerald text-cream px-6 py-4 shadow-2xl">
              <p className="text-xs tracking-[0.25em] uppercase text-gold-soft">BB Glow Facial</p>
              <p className="font-display text-3xl mt-0.5">অফারে ১,২০০</p>
            </div>
          </div>
        </Reveal>
        <Reveal delay={100}>
          <p className="text-[12px] font-semibold tracking-[0.3em] uppercase text-gold">Hair Studio & Skin</p>
          <h2 className="mt-2 font-display text-4xl sm:text-5xl font-semibold text-emerald leading-tight">চুল আর ত্বকের <em className="text-gold">যত্নও</em> এখানেই</h2>
          <p className="mt-4 text-ink/75 leading-relaxed">হেয়ার কালারসহ চুলের সব সার্ভিস দেওয়া হয় — Hair Botox, কেরাটিন, ডিপ শাইন ট্রিটমেন্ট। সঙ্গে ফেসিয়াল ও BB গ্লো ফেসিয়াল, বিয়ের আগের গ্লোর জন্য।</p>
          <ul className="mt-6 space-y-3 text-ink/85">
            <li className="flex gap-3"><span className="text-gold">✦</span>Hair Botox — <strong>৳৩,০০০ থেকে</strong></li>
            <li className="flex gap-3"><span className="text-gold">✦</span>হেয়ার ট্রিটমেন্ট অফারে <strong>৳৩,০০০–৬,০০০</strong></li>
            <li className="flex gap-3"><span className="text-gold">✦</span>আইল্যাশ এক্সটেনশন ও মেহেন্দি আর্ট</li>
            <li className="flex gap-3"><span className="text-gold">✦</span>হোম সার্ভিসের সুবিধা</li>
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/services/hair-services" className="rounded-full bg-emerald px-6 py-3 font-semibold text-cream hover:bg-emerald-soft">হেয়ার সার্ভিস দেখুন</Link>
            <Link href="/services/facial" className="rounded-full border border-emerald/40 px-6 py-3 font-semibold text-emerald hover:bg-emerald hover:text-cream">ফেসিয়াল দেখুন</Link>
          </div>
        </Reveal>
      </section>

      {/* PRICE BOARD */}
      <section className="bg-emerald-pale/60 border-y border-gold/30">
        <div className="mx-auto max-w-5xl px-5 sm:px-6 py-16 lg:py-20">
          <div className="text-center">
            <SectionHead kicker="Price Board" title={<>প্রকাশিত <em className="text-gold">দাম ও অফার</em></>} sub="নিচের দামগুলো স্যালনের Facebook পেজে প্রকাশিত অফার অনুযায়ী। বুকিংয়ের আগে কল করে বর্তমান অফার যাচাই করুন।" />
          </div>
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
        </div>
      </section>

      {/* REELS */}
      <section className="mx-auto max-w-7xl px-5 sm:px-6 py-16 lg:py-24">
        <SectionHead kicker="Watch The Looks" title={<>রিলে <em className="text-gold">আসল ব্রাইডরা</em></>} sub="ট্যাপ করলেই এই পেজে ভিডিও চলবে — Facebook-এ যাওয়ার দরকার নেই।" />
        <div className="mt-10 grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
          {REELS.map((r, i) => (
            <Reveal key={r.url} delay={(i % 3) * 80}><ReelCard {...r} /></Reveal>
          ))}
        </div>
      </section>

      {/* BOOKING STEPS + CTA */}
      <section className="mx-auto max-w-7xl px-5 sm:px-6 pb-16 lg:pb-24">
        <SectionHead kicker="How Booking Works" title={<>তিন ধাপে <em className="text-gold">তারিখ বুক</em></>} />
        <div className="mt-10 grid md:grid-cols-3 gap-5">
          {[
            { n: "০১", t: "লুক বেছে নিন", d: "ব্রাইডাল, রিসেপশন, হলুদ, পার্টি — পছন্দের লুক বা প্যাকেজ ঠিক করুন।" },
            { n: "০২", t: "রিকোয়েস্ট পাঠান", d: `বুকিং ফর্মে তথ্য দিলে WhatsApp মেসেজ তৈরি হবে, অথবা সরাসরি কল করুন ${SALON.phoneDisplay}।` },
            { n: "০৩", t: "তারিখ নিশ্চিত", d: "স্যালন থেকে জবাব পেলেই আপনার বিশেষ দিনের তারিখ ধরা থাকবে।" },
          ].map((s, i) => (
            <Reveal key={s.n} delay={i * 90}>
              <div className="h-full rounded-[1.6rem] border border-gold/40 bg-ivory p-7 shadow hover:shadow-xl transition-shadow">
                <p className="font-display italic text-5xl text-gold">{s.n}</p>
                <h3 className="mt-3 font-display text-2xl font-semibold text-emerald">{s.t}</h3>
                <p className="mt-2 text-ink/70 leading-relaxed">{s.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <div className="relative mt-10 overflow-hidden rounded-[2rem] bg-emerald-deep text-cream px-6 py-12 sm:px-12 text-center">
            <span aria-hidden className="pointer-events-none select-none absolute left-1/2 -translate-x-1/2 -top-16 font-display italic text-[11rem] leading-none text-cream/[0.05]">AM</span>
            <p className="relative font-display italic text-3xl sm:text-4xl text-gold-soft">“Make your special day more special”</p>
            <p className="relative mt-3 text-cream/80">{SALON.addressBn} · কল {SALON.phoneDisplay}</p>
            <Link href="/booking" className="relative mt-7 inline-block rounded-full bg-gold px-8 py-4 font-semibold text-emerald-deep shadow-lg hover:bg-gold-soft">আজই তারিখ বুক করুন</Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
