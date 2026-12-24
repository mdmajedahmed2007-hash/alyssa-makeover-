import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-3xl px-5 py-24 text-center">
      <p className="font-display italic text-8xl text-gold">404</p>
      <h1 className="mt-4 font-display text-4xl font-semibold text-emerald">এই পেজটি খুঁজে পাওয়া যায়নি</h1>
      <p className="mt-3 text-ink/70">হয়তো লিংকটি বদলে গেছে। হোমপেজ থেকে আবার শুরু করুন।</p>
      <Link href="/" className="mt-8 inline-block rounded-full bg-emerald px-8 py-3.5 font-semibold text-cream hover:bg-emerald-soft">হোমপেজে যান</Link>
    </section>
  );
}
