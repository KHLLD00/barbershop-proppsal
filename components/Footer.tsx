import Link from "next/link";
import { shop } from "@/lib/config";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink-2">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="display text-4xl">{shop.name}</p>
          <p className="mt-4 max-w-xs text-steel">{shop.tagline}</p>
        </div>

        <div>
          <h2 className="font-semibold">Hours</h2>
          <dl className="mt-3 space-y-2 text-steel">
            {shop.hours.map((h) => (
              <div key={h.days}>
                <dt>{h.days}</dt>
                <dd className="text-lather">{h.time}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div>
          <h2 className="font-semibold">Find us</h2>
          <address className="mt-3 not-italic text-steel">
            <a href={shop.mapsUrl} className="hover:text-lather">{shop.address}</a>
            <p className="mt-2">
              <a href={`https://wa.me/${shop.whatsapp}`} className="hover:text-lather">WhatsApp {shop.phoneDisplay}</a>
            </p>
            <p>
              <a href={`https://instagram.com/${shop.instagram}`} className="hover:text-lather">@{shop.instagram}</a>
            </p>
          </address>
          <Link href="/book" className="mt-5 inline-block text-blue underline underline-offset-4">
            Book a cut
          </Link>
        </div>
      </div>
    </footer>
  );
}
