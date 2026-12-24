import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import { SERVICES, SALON } from "@/lib/data";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const s = SERVICES.find((x) => x.slug === params.slug);
  if (!s) return {};
  return { title: `${s.nameBn} (${s.nameEn}) — Alyssa Makeover`, description: s.short };
}

export default function ServiceDetail({ params }: { params: { slug: string } }) {
  const s = SERVICES.find((x) => x.slug === params.slug);
  if (!s) notFound();
  const others = SERVICES.filter((x) => x.slug !== s.slug).slice(0, 3);
  return (
    <>
      <section className="mx-auto max-w-7xl px-5 sm:px-6 py-12 lg:py-20 grid lg:grid-cols-2 gap-12 items-start">
        <Reveal>
          <div className="arch gold-frame overflow-hidden max-w-md mx-auto lg:mx-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={s.image} alt={s.nameBn} className="aspect-[4/5] w-full object-cover object-top" />
          </div>
        </Reveal>
        <Reveal delay={100}>
          <p className="text-[12px] font-semibold tracking-[0.3em] uppercase text-gold">{s.nameEn} · {s.tag}</p>
          <h1 className="mt-2 font-display text-5xl sm:text-6xl font-semibold text-emerald leading-tight">{s.nameBn}</h1>
          {s.detail.map((p) => (
            <p key={p} className="mt-4 text-ink/80 text-lg leading-relaxed">{p}</p>
          ))}
          <div className="mt-7 rounded-[1.4rem] border border-gold/45 bg-cream/70 p-6">
            <p className="font-semibold text-emerald">যা যা থাকছে</p>
            <ul className="mt-3 space-y-2.5 text-ink/85">
              {s.includes.map((inc) => (
                <li key={inc} className="flex gap-3"><span className="text-gold">✦</span>{inc}</li>
              ))}
            </ul>
            <p className="mt-5 font-display text-2xl font-semibold text-gold">{s.priceNote}</p>
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href={`/booking?service=${s.slug}`} className="rounded-full bg-emerald px-7 py-3.5 font-semibold text-cream shadow hover:bg-emerald-soft">এই সার্ভিসে বুকিং করুন</Link>
            <a href={`tel:${SALON.phoneIntl}`} className="rounded-full border border-emerald/40 px-7 py-3.5 font-semibold text-emerald hover:bg-emerald hover:text-cream">☎ {SALON.phoneDisplay}</a>
          </div>
          <p className="mt-4 text-sm text-ink/60">{SALON.addressBn} · হোম সার্ভিসের সুবিধা আছে</p>
        </Reveal>
      </section>
      <section className="bg-cream/60 border-t border-gold/30">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 py-14">
          <h2 className="font-display text-4xl font-semibold text-emerald">আরও <em className="text-gold">সার্ভিস</em></h2>
          <div className="mt-8 grid sm:grid-cols-3 gap-5">
            {others.map((o) => (
              <Link key={o.slug} href={`/services/${o.slug}`} className="group overflow-hidden rounded-[1.6rem] bg-ivory shadow hover:shadow-2xl transition-shadow">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={o.image} alt={o.nameBn} loading="lazy" className="aspect-[16/10] w-full object-cover object-top group-hover:scale-105 transition-transform duration-700" />
                <div className="p-5">
                  <p className="text-[11px] tracking-[0.25em] uppercase text-gold font-semibold">{o.nameEn}</p>
                  <p className="font-display text-2xl font-semibold text-emerald mt-1">{o.nameBn}</p>
                  <p className="text-sm font-semibold text-gold mt-2">{o.priceNote}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
