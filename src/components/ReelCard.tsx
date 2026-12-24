"use client";
import { useState } from "react";

export default function ReelCard({ url, titleBn, image }: { url: string; titleBn: string; image: string }) {
  const [playing, setPlaying] = useState(false);
  const embed = `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(url)}&show_text=false&width=320`;
  return (
    <div className="group relative overflow-hidden rounded-[1.6rem] bg-emerald-deep aspect-[9/16] shadow-lg">
      {playing ? (
        <iframe src={embed} title={titleBn} className="absolute inset-0 h-full w-full" allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen loading="lazy" />
      ) : (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={image} alt={titleBn} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-emerald-deep/90 via-transparent to-transparent" />
          <button onClick={() => setPlaying(true)} aria-label={`${titleBn} — ভিডিও চালান`} className="absolute inset-0 flex items-center justify-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gold text-emerald-deep text-xl shadow-xl transition-transform group-hover:scale-110">▶</span>
          </button>
          <div className="absolute bottom-0 inset-x-0 p-4 text-cream pointer-events-none">
            <p className="text-[11px] tracking-[0.2em] uppercase text-gold-soft">Facebook Reel</p>
            <p className="font-semibold leading-snug">{titleBn}</p>
            <p className="text-xs text-cream/75 mt-0.5">ট্যাপ করলেই এই পেজে চলবে</p>
          </div>
        </>
      )}
      <a href={url} target="_blank" rel="noreferrer" className="absolute top-3 right-3 rounded-full bg-emerald-deep/70 text-cream text-[11px] px-2.5 py-1 hover:bg-emerald-deep">
        Facebook-এ খুলুন ↗
      </a>
    </div>
  );
}
