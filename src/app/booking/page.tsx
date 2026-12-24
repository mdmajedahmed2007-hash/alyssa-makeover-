import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import BookingForm from "@/components/BookingForm";
import { SALON } from "@/lib/data";

export const metadata: Metadata = { title: "বুকিং — Alyssa Makeover", description: "Alyssa Makeover-এ বুকিং রিকোয়েস্ট পাঠান WhatsApp-এ, অথবা কল করুন 01824-337888। ওয়েস্ট মালিবাগ, ঢাকা।" };

export default function BookingPage({ searchParams }: { searchParams: { service?: string } }) {
  return (
    <section className="relative overflow-hidden bg-emerald-deep">
      <span aria-hidden className="pointer-events-none select-none absolute left-0 -top-14 font-display italic text-[13rem] leading-none text-cream/[0.05]">AM</span>
      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 py-14 lg:py-20 grid lg:grid-cols-5 gap-12">
        <Reveal className="lg:col-span-2 text-cream">
          <p className="text-[12px] font-semibold tracking-[0.3em] uppercase text-gold-soft">Book Your Special Day</p>
          <h1 className="mt-2 font-display text-5xl sm:text-6xl font-semibold leading-tight">তারিখ <em className="text-gold-soft">বুক করুন</em></h1>
          <p className="mt-5 text-cream/85 text-lg leading-relaxed">
            ফর্মটি পূরণ করলে আপনার তথ্যসহ WhatsApp মেসেজ তৈরি হয়ে স্যালনের নম্বরে খুলবে — Send চাপলেই রিকোয়েস্ট পৌঁছে যাবে। তারিখ নিশ্চিত হবে স্যালনের জবাবের পর।
          </p>
          <ul className="mt-8 space-y-4 text-cream/90">
            <li className="flex gap-3"><span className="text-gold-soft">☎</span><span>কল: <a href={`tel:${SALON.phoneIntl}`} className="font-semibold text-gold-soft">{SALON.phoneDisplay}</a></span></li>
            <li className="flex gap-3"><span className="text-gold-soft">✦</span><span>{SALON.addressBn}</span></li>
            <li className="flex gap-3"><span className="text-gold-soft">✦</span><span>হোম সার্ভিসের সুবিধা আছে</span></li>
            <li className="flex gap-3"><span className="text-gold-soft">✦</span><span>পার্টি মেকওভারে অফার — সীমিত স্লট, আগেই বুক করুন</span></li>
          </ul>
          <div className="mt-10 hidden lg:block overflow-hidden rounded-[1.6rem] border border-gold/40 shadow-2xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/pink-kabin-bride.webp" alt="গোলাপি কাবিন ব্রাইডাল লুক" loading="lazy" className="aspect-[4/3] w-full object-cover object-top" />
          </div>
        </Reveal>
        <Reveal delay={100} className="lg:col-span-3">
          <BookingForm initialService={searchParams.service || ""} />
        </Reveal>
      </div>
    </section>
  );
}
