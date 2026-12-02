import type { Metadata } from "next";
import GalleryGrid from "@/components/GalleryGrid";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Recent fades, tapers, beard shape-ups and kids cuts.",
};

export default function GalleryPage() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16 md:py-24">
      <h1 className="display text-6xl sm:text-8xl">Gallery</h1>
      <p className="mt-6 mb-12 max-w-md text-lg text-steel">
        Recent work from the chair. Tap a cut to see it larger.
      </p>
      <GalleryGrid />
    </section>
  );
}
