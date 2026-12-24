# Alyssa Makeover — Demo Website

Advanced premium frontend-only demo for Alyssa Makeover (A Luxury Beauty Salon, West Malibagh, Dhaka). Built 2026-12-24 from verified Facebook page facts — see RESEARCH.md.

- Stack: Next.js 14.2.18, React 18, Tailwind 3, TypeScript. Bangla-first UI, Cormorant Garamond + Hind Siliguri.
- 16 routes: home, services + 8 details, packages, gallery, about, booking, contact, faq, 404.
- Real posted prices shown with offer context; bridal packages say call/inbox for price. No invented facts.
- Booking form validates name/mobile/service/date, saves to localStorage with ref AM-2026-XXXXX, and opens wa.me/8801824337888 with a prefilled Bangla message. Verify WhatsApp exists on that number before pitching; never test-send.
- Images: real Facebook photos as .webp + .b64; `scripts/decode-images.js` runs on predev/prebuild.

Run: `npm install && npm run dev` · Build: `npm run build`
