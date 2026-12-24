import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import GalleryGrid from "@/components/GalleryGrid";
import ReelCard from "@/components/ReelCard";
import { REELS } from "@/lib/data";

export const metadata: Metadata = { title: "গ্যালারি — Alyssa Makeover", description: "Alyssa Makeover-এর আসল ব্রাইডাল ও পার্টি লুকের ছবি ও রিল — ওয়েস্ট মালিবাগ, ঢাকা।" };

export default function GalleryPage() {
  return (
    <section className="mx-auto max-w-7xl px-5 sm:px-6 py-14 lg:py-20">
      <Reveal>
        <p className="text-[12px] font-semibold tracking-[0.3em] uppercase text-gold">Gallery</p>
        <h1 className="mt-2 font-display text-5xl sm:text-6xl font-semibold text-emerald">আসল ব্রাইডদের <em className="text-gold">গ্যালারি</em></h1>
        <p className="mt-4 text-ink/70 max-w-2xl">সব ছবি স্যালনের নিজের Facebook পেজ থেকে — ছবিতে ট্যাপ করলে বড় করে দেখা যাবে।</p>
      </Reveal>
      <div className="mt-10"><GalleryGrid /></div>
      <Reveal>
        <h2 className="mt-20 font-display text-4xl sm:text-5xl font-semibold text-emerald">রিলে <em className="text-gold">দেখুন</em></h2>
      </Reveal>
      <div className="mt-8 grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
        {REELS.map((r) => <ReelCard key={r.url} {...r} />)}
      </div>
    </section>
  );
}
