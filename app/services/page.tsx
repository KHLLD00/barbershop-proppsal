import type { Metadata } from "next";
import Link from "next/link";
import { formatNaira, services } from "@/lib/config";

export const metadata: Metadata = {
  title: "Services and prices",
  description: "Skin fades, classic cuts, beard trims, hot towel shaves and kids cuts, with prices in naira.",
};

export default function ServicesPage() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16 md:py-24">
      <h1 className="display text-6xl sm:text-8xl">Services and prices</h1>
      <p className="mt-6 max-w-md text-lg text-steel">
        Every cut ends with a neckline clean-up. Pay in the chair, cash or transfer.
      </p>

      <ul className="mt-14">
        {services.map((s) => (
          <li
            key={s.id}
            className="grid items-center gap-x-8 gap-y-3 border-t border-white/10 py-7 last:border-b md:grid-cols-[1fr_1.2fr_11rem_5rem]"
          >
            <h2 className="text-2xl font-semibold">{s.name}</h2>
            <p className="max-w-sm text-steel">{s.note}</p>
            <p className="flex items-baseline gap-6 tabular-nums text-steel">
              <span className="w-14">{s.minutes} min</span>
              <span className="text-xl font-semibold text-lather">{formatNaira(s.price)}</span>
            </p>
            <Link
              href={`/book?service=${s.id}`}
              aria-label={`Book ${s.name.toLowerCase()}`}
              className="justify-self-start rounded-sm border border-white/25 px-5 py-2 text-sm font-semibold transition-colors hover:border-blue hover:text-blue md:justify-self-end"
            >
              Book
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
