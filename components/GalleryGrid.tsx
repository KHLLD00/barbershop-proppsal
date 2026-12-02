"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import FadeBands from "@/components/FadeBands";
import { cutCategories, cuts, type CutCategory } from "@/lib/config";

type Cut = (typeof cuts)[number];
type Filter = "All" | CutCategory;

function CutPicture({ cut, sizes }: { cut: Cut; sizes: string }) {
  if (cut.src) {
    return <Image src={cut.src} alt={cut.name} fill sizes={sizes} className="object-cover" />;
  }
  const steps = 5 + (Number(cut.id.slice(1)) % 3);
  return <FadeBands steps={steps} className="h-full opacity-60" />;
}

export default function GalleryGrid() {
  const [filter, setFilter] = useState<Filter>("All");
  const [active, setActive] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const visible = filter === "All" ? cuts : cuts.filter((c) => c.category === filter);
  const current = active === null ? null : visible[active];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (active !== null && !dialog.open) dialog.showModal();
    if (active === null && dialog.open) dialog.close();
  }, [active]);

  const step = (by: number) => setActive((i) => (i === null ? null : (i + by + visible.length) % visible.length));

  return (
    <>
      <div role="group" aria-label="Filter by style" className="flex flex-wrap gap-2">
        {(["All", ...cutCategories] as Filter[]).map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => {
              setFilter(f);
              setActive(null);
            }}
            className="rounded-sm border border-white/25 px-4 py-2 text-sm font-semibold transition-colors hover:border-lather aria-pressed:border-blue aria-pressed:bg-blue aria-pressed:text-ink"
          >
            {f}
          </button>
        ))}
      </div>

      <ul className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
        {visible.map((cut, i) => (
          <li key={cut.id}>
            <button type="button" onClick={() => setActive(i)} className="group block w-full text-left">
              <span className="relative block aspect-[4/5] overflow-hidden rounded-sm bg-ink-2 transition-transform group-hover:-translate-y-1">
                <CutPicture cut={cut} sizes="(min-width: 768px) 25vw, 50vw" />
              </span>
              <span className="mt-2 block text-sm font-semibold">{cut.name}</span>
              <span className="block text-sm text-steel">{cut.category}</span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-label={current?.name ?? "Cut preview"}
        onClose={() => setActive(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setActive(null);
        }}
        className="m-auto w-[min(92vw,30rem)] rounded-sm bg-ink-2 p-0 text-lather backdrop:bg-black/80"
      >
        {current && (
          <div>
            <div className="relative aspect-[4/5] bg-ink">
              <CutPicture cut={current} sizes="30rem" />
            </div>
            <div className="flex items-center justify-between gap-4 p-4">
              <div>
                <p className="font-semibold">{current.name}</p>
                <Link href="/book" className="text-blue underline underline-offset-4">
                  Book a cut like this
                </Link>
              </div>
              <div className="flex gap-2">
                <button type="button" onClick={() => step(-1)} aria-label="Previous cut" className="rounded-sm border border-white/25 px-3 py-2 hover:border-lather">
                  Prev
                </button>
                <button type="button" onClick={() => step(1)} aria-label="Next cut" className="rounded-sm border border-white/25 px-3 py-2 hover:border-lather">
                  Next
                </button>
                <button type="button" onClick={() => setActive(null)} className="rounded-sm bg-lather px-3 py-2 font-semibold text-ink">
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
