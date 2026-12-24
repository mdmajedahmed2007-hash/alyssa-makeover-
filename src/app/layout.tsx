import type { Metadata } from "next";
import { Cormorant_Garamond, Hind_Siliguri } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SALON } from "@/lib/data";
import "./globals.css";

const display = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600", "700"], style: ["normal", "italic"], variable: "--font-display" });
const body = Hind_Siliguri({ subsets: ["bengali", "latin"], weight: ["400", "500", "600", "700"], variable: "--font-body" });

export const metadata: Metadata = {
  title: "Alyssa Makeover — A Luxury Beauty Salon | ওয়েস্ট মালিবাগ, ঢাকা",
  description: "ব্রাইডাল মেকওভার, পার্টি মেকআপ, ফেসিয়াল ও হেয়ার সার্ভিস — Alyssa Makeover, 63/1 West Malibagh, Dhaka. Book your special day: 01824-337888",
  openGraph: {
    title: "Alyssa Makeover — A Luxury Beauty Salon",
    description: "Make your special day more special. Bridal, party, facial & hair services in West Malibagh, Dhaka.",
    images: ["/images/cover-bride.webp"],
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="bn">
      <body className={`${display.variable} ${body.variable} font-body bg-ivory text-ink antialiased`}>
        <Header />
        <main>{children}</main>
        <Footer />
        <a href={`https://wa.me/${SALON.whatsapp}`} target="_blank" rel="noreferrer" aria-label="WhatsApp-এ মেসেজ করুন"
          className="hidden sm:flex fixed bottom-6 right-6 z-40 items-center gap-2 rounded-full bg-[#1FA855] text-white font-semibold px-5 py-3.5 shadow-2xl hover:scale-105 transition-transform">
          WhatsApp
        </a>
        <nav aria-label="দ্রুত যোগাযোগ" className="sm:hidden fixed bottom-0 inset-x-0 z-40 grid grid-cols-3 bg-emerald-deep text-cream text-center font-semibold shadow-[0_-4px_20px_rgba(0,0,0,.25)]">
          <a href={`tel:${SALON.phoneIntl}`} className="py-3.5">☎ কল</a>
          <a href={`https://wa.me/${SALON.whatsapp}`} target="_blank" rel="noreferrer" className="py-3.5 bg-[#1FA855] text-white">WhatsApp</a>
          <a href="/booking" className="py-3.5">বুকিং</a>
        </nav>
      </body>
    </html>
  );
}
