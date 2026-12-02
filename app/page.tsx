import Link from "next/link";
import FadeBands from "@/components/FadeBands";
import { cuts, formatNaira, reviews, services, shop } from "@/lib/config";

export default function Home() {
  return (
    <>
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-20 pt-14 md:grid-cols-[1.25fr_0.75fr] md:pt-20">
        <div>
          <h1 className="display text-[4.5rem] sm:text-[6.5rem] lg:text-[8.5rem]">
            Clean from the skin up.
          </h1>
          <p className="mt-8 max-w-md text-lg text-steel">
            Skin fades, tapers and beard work by {shop.barber}. Pick a time and send it on WhatsApp in under a minute.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/book" className="rounded-sm bg-blue px-6 py-3 font-semibold text-ink transition-colors hover:bg-lather">
              Book a cut
            </Link>
            <Link href="/services" className="rounded-sm border border-white/25 px-6 py-3 font-semibold transition-colors hover:border-lather">
              See prices
            </Link>
          </div>
        </div>
        <FadeBands className="h-56 md:h-[26rem]" />
      </section>

      <section className="border-t border-white/10">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 className="display text-5xl sm:text-6xl">Prices</h2>
            <p className="mt-4 max-w-xs text-steel">Paid in the chair, cash or transfer. No booking fee.</p>
          </div>
          <div>
            <ul>
              {services.slice(0, 5).map((s) => (
                <li key={s.id} className="flex items-baseline justify-between gap-6 border-b border-white/10 py-5">
                  <div>
                    <p className="text-xl font-semibold">{s.name}</p>
                    <p className="mt-1 text-steel">{s.minutes} minutes</p>
                  </div>
                  <p className="text-xl font-semibold tabular-nums">{formatNaira(s.price)}</p>
                </li>
              ))}
            </ul>
            <Link href="/services" className="mt-6 inline-block text-blue underline underline-offset-4">
              All services
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 bg-ink-2">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <div className="flex items-end justify-between gap-6">
            <h2 className="display text-5xl sm:text-6xl">Recent cuts</h2>
            <Link href="/gallery" className="text-blue underline underline-offset-4">
              Full gallery
            </Link>
          </div>
          <ul className="mt-10 grid gap-5 sm:grid-cols-3">
            {cuts.slice(0, 3).map((c, i) => (
              <li key={c.id}>
                <div className="aspect-[4/5] overflow-hidden rounded-sm bg-ink">
                  <FadeBands steps={5 + i} className="h-full opacity-60" />
                </div>
                <p className="mt-3 font-semibold">{c.name}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-white/10">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <h2 className="display text-5xl sm:text-6xl">Regulars say</h2>
          <ul className="mt-10 grid gap-10 md:grid-cols-3">
            {reviews.map((r) => (
              <li key={r.name}>
                <blockquote className="text-lg leading-relaxed">{r.text}</blockquote>
                <p className="mt-4 text-steel">{r.name}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
