import Link from "next/link";
import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import { SALON } from "@/lib/data";

export const metadata: Metadata = { title: "যোগাযোগ — Alyssa Makeover", description: "Alyssa Makeover, 63/1 West Malibagh, DIT Road, Dhaka 1217. কল 01824-337888।" };

const CARDS = [
  { title: "ঠিকানা", body: SALON.addressBn, sub: SALON.addressEn, href: SALON.maps, cta: "Google Maps-এ দেখুন ↗" },
  { title: "কল / WhatsApp", body: SALON.phoneDisplay, sub: "বুকিংয়ের জন্য কল করুন", href: `tel:${SALON.phoneIntl}`, cta: "এখনই কল করুন" },
  { title: "ইমেইল", body: SALON.email, sub: "লিখে জানতে চাইলে", href: `mailto:${SALON.email}`, cta: "ইমেইল পাঠান" },
  { title: "Facebook", body: "Alyssa makeover", sub: "33K ফলোয়ার · প্রতিদিন নতুন লুক", href: SALON.facebook, cta: "পেজে যান ↗" },
];

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-7xl px-5 sm:px-6 py-14 lg:py-20">
      <Reveal>
        <p className="text-[12px] font-semibold tracking-[0.3em] uppercase text-gold">Contact</p>
        <h1 className="mt-2 font-display text-5xl sm:text-6xl font-semibold text-emerald">যোগাযোগ <em className="text-gold">করুন</em></h1>
        <p className="mt-4 text-ink/70 max-w-2xl">বুকিং, দাম বা হোম সার্ভিস নিয়ে যেকোনো প্রশ্নে কল, WhatsApp, Messenger কিংবা ইমেইল — যেভাবে সুবিধা।</p>
      </Reveal>
      <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {CARDS.map((c, i) => (
          <Reveal key={c.title} delay={i * 70}>
            <div className="h-full rounded-[1.6rem] border border-gold/40 bg-ivory p-7 shadow hover:shadow-2xl transition-shadow">
              <p className="text-xs font-semibold tracking-[0.25em] uppercase text-gold">{c.title}</p>
              <p className="mt-3 font-display text-2xl font-semibold text-emerald break-words leading-snug">{c.body}</p>
              <p className="mt-1.5 text-sm text-ink/65">{c.sub}</p>
              <a href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="mt-5 inline-block font-semibold text-emerald underline underline-offset-4 hover:text-gold">{c.cta}</a>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal>
        <div className="mt-10 grid lg:grid-cols-2 overflow-hidden rounded-[2rem] bg-emerald-deep text-cream shadow-2xl">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/cover-bride.webp" alt="Alyssa Makeover শ্যাম্পেইন ব্রাইডাল লুক" loading="lazy" className="h-72 lg:h-full w-full object-cover" />
          <div className="p-8 sm:p-12 flex flex-col justify-center">
            <p className="font-display italic text-3xl sm:text-4xl text-gold-soft">“Make your special day more special”</p>
            <p className="mt-4 text-cream/85 leading-relaxed">আপনার তারিখটি ধরে রাখতে আজই বুকিং রিকোয়েস্ট পাঠান, অথবা সরাসরি কল করুন {SALON.phoneDisplay} নম্বরে।</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/booking" className="rounded-full bg-gold px-7 py-3.5 font-semibold text-emerald-deep hover:bg-gold-soft">বুকিং করুন</Link>
              <a href={SALON.messenger} target="_blank" rel="noreferrer" className="rounded-full border border-cream/40 px-7 py-3.5 font-semibold hover:bg-cream hover:text-emerald-deep">Messenger-এ ইনবক্স</a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
