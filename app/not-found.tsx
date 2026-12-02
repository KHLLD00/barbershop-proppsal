import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-24 md:py-32">
      <h1 className="display text-6xl sm:text-8xl">Page not found</h1>
      <p className="mt-6 max-w-md text-lg text-steel">
        That link doesn&apos;t go anywhere. Head back home or book your next cut.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/" className="rounded-sm border border-white/25 px-6 py-3 font-semibold transition-colors hover:border-lather">
          Home
        </Link>
        <Link href="/book" className="rounded-sm bg-blue px-6 py-3 font-semibold text-ink transition-colors hover:bg-lather">
          Book a cut
        </Link>
      </div>
    </section>
  );
}
