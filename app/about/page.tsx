import type { Metadata } from "next";
import Link from "next/link";
import { shop } from "@/lib/config";

export const metadata: Metadata = {
  title: "About and contact",
  description: `Meet ${shop.barber} and find ${shop.name} in Wuse 2, Abuja.`,
};

const standards = [
  { title: "Clean tools", text: "Clippers, combs and capes are disinfected between every client." },
  { title: "Honest timing", text: "A fade takes 45 minutes. Booked clients are seen on time, so there is no queue to sit through." },
  { title: "Walk-ins", text: "Welcome when a chair is free. Booked clients go first." },
];

export default function AboutPage() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <h1 className="display text-6xl sm:text-8xl">About the shop</h1>
        <div className="mt-12 grid gap-12 md:grid-cols-[1.1fr_0.9fr]">
          <div className="max-w-xl space-y-5 text-lg leading-relaxed">
            <p>
              {shop.name} started in 2017 as a single chair in Wuse 2. {shop.barber} learned to cut in his uncle&apos;s
              shop in Kubwa, and he still runs his own on one rule: nobody leaves with a visible blend line.
            </p>
            <p>
              Most of the week is skin fades, tapers and beard shape-ups for people who work nearby and want the same
              result every two weeks. Kids are welcome, and so are first-timers who are not sure what to ask for.
            </p>
            <p>Running late? Message on WhatsApp and he will move you to the next open slot.</p>
          </div>
          <ul className="space-y-6">
            {standards.map((s) => (
              <li key={s.title} className="border-t border-white/10 pt-4">
                <h2 className="text-xl font-semibold">{s.title}</h2>
                <p className="mt-1 text-steel">{s.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-white/10 bg-ink-2">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-[1.1fr_0.9fr] md:py-20">
          <div>
            <h2 className="display text-5xl sm:text-6xl">Visit</h2>
            <address className="mt-6 text-lg not-italic">
              {shop.address}
            </address>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={shop.mapsUrl}
                className="rounded-sm border border-white/25 px-5 py-3 font-semibold transition-colors hover:border-lather"
              >
                Get directions
              </a>
              <a
                href={`https://wa.me/${shop.whatsapp}`}
                className="rounded-sm bg-blue px-5 py-3 font-semibold text-ink transition-colors hover:bg-lather"
              >
                WhatsApp {shop.phoneDisplay}
              </a>
            </div>
            <p className="mt-6 text-steel">
              Instagram:{" "}
              <a href={`https://instagram.com/${shop.instagram}`} className="text-lather underline underline-offset-4">
                @{shop.instagram}
              </a>
            </p>
          </div>
          <div>
            <h2 className="text-xl font-semibold">Opening hours</h2>
            <dl className="mt-4">
              {shop.hours.map((h) => (
                <div key={h.days} className="flex justify-between gap-6 border-t border-white/10 py-4">
                  <dt className="text-steel">{h.days}</dt>
                  <dd>{h.time}</dd>
                </div>
              ))}
            </dl>
            <Link href="/book" className="mt-4 inline-block text-blue underline underline-offset-4">
              Book a cut
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
