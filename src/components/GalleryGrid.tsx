"use client";
import { useState } from "react";
import { GALLERY } from "@/lib/data";

export default function GalleryGrid() {
  const [active, setActive] = useState<number | null>(null);
  return (
    <>
      <div className="columns-2 md:columns-3 gap-4 [column-fill:balance]">
        {GALLERY.map((g, i) => (
          <button key={g.image} onClick={() => setActive(i)} className="mb-4 block w-full break-inside-avoid overflow-hidden rounded-[1.4rem] relative group text-left shadow">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={g.image} alt={g.caption} loading="lazy" className="w-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <span className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-emerald-deep/85 to-transparent text-cream text-sm font-medium px-4 pt-8 pb-3">{g.caption}</span>
          </button>
        ))}
      </div>
      {active !== null && (
        <div className="fixed inset-0 z-50 bg-emerald-deep/95 flex flex-col items-center justify-center p-4" role="dialog" aria-modal="true" aria-label={GALLERY[active].caption}>
          <button onClick={() => setActive(null)} aria-label="বন্ধ করুন" className="absolute top-4 right-4 h-11 w-11 rounded-full bg-gold text-emerald-deep text-lg font-bold">✕</button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={GALLERY[active].image} alt={GALLERY[active].caption} className="max-h-[80vh] w-auto rounded-2xl shadow-2xl object-contain" />
          <p className="text-cream mt-4 font-medium">{GALLERY[active].caption}</p>
          <div className="mt-3 flex gap-3">
            <button onClick={() => setActive((active - 1 + GALLERY.length) % GALLERY.length)} className="rounded-full border border-gold-soft text-gold-soft px-5 py-2">← আগের</button>
            <button onClick={() => setActive((active + 1) % GALLERY.length)} className="rounded-full border border-gold-soft text-gold-soft px-5 py-2">পরের →</button>
          </div>
        </div>
      )}
    </>
  );
}
