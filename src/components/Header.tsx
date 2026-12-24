"use client";
import Link from "next/link";
import { useState } from "react";
import { SALON } from "@/lib/data";

const NAV = [
  { href: "/", label: "হোম" },
  { href: "/services", label: "সার্ভিস" },
  { href: "/packages", label: "প্যাকেজ" },
  { href: "/gallery", label: "গ্যালারি" },
  { href: "/about", label: "আমাদের সম্পর্কে" },
  { href: "/faq", label: "জিজ্ঞাসা" },
  { href: "/contact", label: "যোগাযোগ" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 shadow-[0_1px_0_rgba(185,138,47,.35)]">
      <div className="bg-emerald-deep text-cream text-center text-[13px] py-1.5 px-3">
        Book your special day — কল করুন{" "}
        <a href={`tel:${SALON.phoneIntl}`} className="font-semibold text-gold-soft underline underline-offset-2">{SALON.phoneDisplay}</a>
        <span className="hidden sm:inline"> · ওয়েস্ট মালিবাগ, ঢাকা</span>
      </div>
      <div className="bg-ivory/95 backdrop-blur">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 flex items-center justify-between gap-3 py-2.5">
          <Link href="/" className="flex items-center gap-3 min-w-0" aria-label="Alyssa Makeover — হোম">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/logo-strip.webp" alt="Alyssa Makeover — A Luxury Beauty Salon" className="h-10 sm:h-14 w-auto max-w-[180px] sm:max-w-[320px] object-contain" />
          </Link>
          <nav className="hidden lg:flex items-center gap-6 text-[15px] font-medium text-emerald">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} className="hover:text-gold transition-colors">{n.label}</Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a href={`tel:${SALON.phoneIntl}`} className="hidden md:inline-flex items-center gap-1.5 rounded-full border border-emerald/30 px-4 py-2 text-sm font-semibold text-emerald hover:bg-emerald hover:text-cream transition-colors">
              ☎ {SALON.phoneDisplay}
            </a>
            <Link href="/booking" className="inline-flex whitespace-nowrap rounded-full bg-emerald px-4 sm:px-5 py-2.5 text-sm font-semibold text-cream shadow hover:bg-emerald-soft transition-colors">
              বুকিং করুন
            </Link>
            <button onClick={() => setOpen(!open)} aria-label="মেনু" aria-expanded={open} className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-emerald/30 text-emerald text-lg">
              {open ? "✕" : "☰"}
            </button>
          </div>
        </div>
        {open && (
          <nav className="lg:hidden border-t border-gold/30 bg-ivory px-5 py-3 flex flex-col text-emerald font-medium">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="py-2.5 border-b border-cream last:border-0">{n.label}</Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
