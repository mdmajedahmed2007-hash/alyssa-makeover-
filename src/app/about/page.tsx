import Link from "next/link";
import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import { SALON } from "@/lib/data";

export const metadata: Metadata = { title: "আমাদের সম্পর্কে — Alyssa Makeover", description: "Alyssa Makeover — A Luxury Beauty Salon, 63/1 West Malibagh, Dhaka. ব্রাইডাল, পার্টি, ফেসিয়াল ও হেয়ার সার্ভিস।" };

export default function AboutPage() {
  return (
    <section className="mx-auto max-w-7xl px-5 sm:px-6 py-14 lg:py-20 grid lg:grid-cols-2 gap-12 items-center">
      <Reveal>
        <div className="relative max-w-md mx-auto lg:mx-0">
          <div className="arch gold-frame overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/artist-bride.webp" alt="Alyssa Makeover-এ ব্রাইড সাজানোর মুহূর্ত" className="aspect-[4/5] w-full object-cover" />
          </div>
          <div className="absolute -right-3 sm:-right-6 bottom-8 rounded-2xl bg-emerald text-cream px-6 py-4 shadow-2xl text-center">
            <p className="font-display text-3xl text-gold-soft">33K</p>
            <p className="text-xs text-cream/75">Facebook ফলোয়ার</p>
          </div>
        </div>
      </Reveal>
      <Reveal delay={100}>
        <p className="text-[12px] font-semibold tracking-[0.3em] uppercase text-gold">About Us</p>
        <h1 className="mt-2 font-display text-5xl sm:text-6xl font-semibold text-emerald leading-tight">Alyssa <em className="text-gold">Makeover</em></h1>
        <p className="mt-2 font-display italic text-2xl text-ink/60">A Luxury Beauty Salon</p>
        <p className="mt-6 text-lg text-ink/80 leading-relaxed">
          “Book appointment with us — make your special day more special.” ঢাকার ওয়েস্ট মালিবাগে Alyssa Makeover ব্রাইডাল সাজের জন্য পরিচিত নাম — মুসলিম কাবিন, রিসেপশন, হিন্দু ও বৌদ্ধ মুকুট, পাকিস্তানি লুকসহ সব ধাঁচের ব্রাইডাল মেকওভার এখানে করা হয়।
        </p>
        <p className="mt-4 text-ink/80 leading-relaxed">
          ব্রাইডালের পাশাপাশি পার্টি মেকআপ, ফেসিয়াল, হেয়ার কালারসহ চুলের সব সার্ভিস, মেহেন্দি আর্ট ও শাড়ি ড্রেপিং — এমনকি হোম সার্ভিসের সুবিধাও আছে। প্রতিদিনই পেজে নতুন ব্রাইডদের ছবি ও রিল আপলোড হয়, কাজ দেখেই বুকিংয়ের সিদ্ধান্ত নিতে পারবেন।
        </p>
        <dl className="mt-8 grid grid-cols-2 gap-4">
          {[
            ["ঠিকানা", SALON.addressBn],
            ["কল / বুকিং", SALON.phoneDisplay],
            ["ইমেইল", SALON.email],
            ["হোম সার্ভিস", "সুবিধা আছে — কল করে জানুন"],
          ].map(([k, v]) => (
            <div key={k} className="rounded-2xl border border-gold/40 bg-cream/60 p-5">
              <dt className="text-xs font-semibold tracking-widest uppercase text-gold">{k}</dt>
              <dd className="mt-1.5 font-medium text-emerald break-words">{v}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/booking" className="rounded-full bg-emerald px-7 py-3.5 font-semibold text-cream shadow hover:bg-emerald-soft">বুকিং করুন</Link>
          <a href={SALON.facebook} target="_blank" rel="noreferrer" className="rounded-full border border-emerald/40 px-7 py-3.5 font-semibold text-emerald hover:bg-emerald hover:text-cream">Facebook পেজ দেখুন ↗</a>
        </div>
      </Reveal>
    </section>
  );
}
