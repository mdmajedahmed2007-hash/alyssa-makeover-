import Link from "next/link";
import { SALON, SERVICES } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="bg-emerald-deep text-cream mt-0">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 py-14 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="font-display italic text-3xl text-gold-soft">Alyssa Makeover</p>
          <p className="text-sm tracking-[0.25em] uppercase text-cream/70 mt-1">A Luxury Beauty Salon</p>
          <p className="mt-4 text-cream/85 leading-relaxed max-w-md">
            “Book appointment with us — make your special day more special.” ব্রাইডাল, পার্টি, ফেসিয়াল ও চুলের সব সার্ভিস এক ঠিকানায়।
          </p>
          <p className="mt-4 text-sm text-cream/70">Facebook-এ 33K ফলোয়ার · ছবি: স্যালনের নিজের পেজ থেকে</p>
        </div>
        <div>
          <p className="font-semibold text-gold-soft mb-3">সার্ভিস</p>
          <ul className="space-y-2 text-cream/85 text-[15px]">
            {SERVICES.slice(0, 6).map((s) => (
              <li key={s.slug}><Link className="hover:text-gold-soft" href={`/services/${s.slug}`}>{s.nameBn}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-semibold text-gold-soft mb-3">যোগাযোগ</p>
          <ul className="space-y-2.5 text-cream/85 text-[15px]">
            <li>{SALON.addressBn}</li>
            <li><a className="hover:text-gold-soft" href={`tel:${SALON.phoneIntl}`}>☎ {SALON.phoneDisplay}</a></li>
            <li><a className="hover:text-gold-soft break-all" href={`mailto:${SALON.email}`}>{SALON.email}</a></li>
            <li><a className="hover:text-gold-soft" href={SALON.facebook} target="_blank" rel="noreferrer">Facebook পেজ ↗</a></li>
            <li><a className="hover:text-gold-soft" href={SALON.maps} target="_blank" rel="noreferrer">Google Maps-এ দেখুন ↗</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-cream/15">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 py-4 pb-24 sm:pb-4 flex flex-wrap gap-2 justify-between text-[13px] text-cream/60">
          <span>© Alyssa Makeover · ওয়েস্ট মালিবাগ, ঢাকা</span>
          <span>দাম ও অফার পেজে প্রকাশিত তথ্য অনুযায়ী — বুকিংয়ের আগে কল করে যাচাই করুন</span>
        </div>
      </div>
    </footer>
  );
}
