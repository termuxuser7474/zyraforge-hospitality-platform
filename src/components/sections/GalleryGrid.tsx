"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X, Expand } from "lucide-react";
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  type GalleryCategory,
} from "@/data/gallery";

export function GalleryGrid({ showFilters = true, limit }: { showFilters?: boolean; limit?: number }) {
  const [active, setActive] = useState<GalleryCategory>("All");
  const [idx, setIdx] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const filtered = active === "All" ? GALLERY_ITEMS : GALLERY_ITEMS.filter((i) => i.category === active);
  const visible = limit ? filtered.slice(0, limit) : filtered;
  const current = idx !== null ? visible[idx] ?? null : null;

  const open = (i: number) => {
    setIdx(i);
    if (dialogRef.current && !dialogRef.current.open) dialogRef.current.showModal();
  };
  const close = () => {
    if (dialogRef.current?.open) dialogRef.current.close();
    setIdx(null);
  };
  const prev = () => idx !== null && setIdx((idx - 1 + visible.length) % visible.length);
  const next = () => idx !== null && setIdx((idx + 1) % visible.length);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (idx === null) return;
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <div>
      {showFilters && (
        <div role="tablist" aria-label="Filter gallery" className="flex flex-wrap gap-2 mb-8">
          {GALLERY_CATEGORIES.map((cat) => (
            <button
              key={cat}
              role="tab"
              type="button"
              aria-selected={active === cat}
              onClick={() => { setActive(cat); setIdx(null); }}
              className={`px-4 py-2 text-[11px] uppercase tracking-[0.18em] rounded-[2px] border transition-colors min-h-[42px] cursor-pointer ${
                active === cat
                  ? "bg-lagoon text-cream border-lagoon"
                  : "bg-transparent text-driftwood border-limestone-dark hover:border-lagoon hover:text-lagoon-deep"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
        {visible.map((item, i) => (
          <figure
            key={item.id}
            className={`group relative overflow-hidden bg-limestone rounded-[2px] ${
              !limit && item.span === "wide" ? "sm:col-span-2" : ""
            }`}
          >
            <button
              type="button"
              onClick={() => open(i)}
              aria-label={`Inspect image: ${item.caption}`}
              className={`block w-full relative overflow-hidden cursor-zoom-in ${
                !limit && item.span === "wide" ? "aspect-[16/9]" : "aspect-[4/3]"
              }`}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                loading="lazy"
                sizes={!limit && item.span === "wide" ? "(max-width: 1024px) 100vw, 66vw" : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"}
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-lagoon-deep/0 group-hover:bg-lagoon-deep/45 transition-colors flex items-end justify-between p-5" aria-hidden="true">
                <div className="opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all text-left">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-champagne">{item.category}</p>
                  <p className="font-serif text-xl text-cream mt-0.5">{item.caption}</p>
                </div>
                <span className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center justify-center w-9 h-9 rounded-full bg-cream/15 text-cream border border-cream/30">
                  <Expand className="w-4 h-4" />
                </span>
              </div>
            </button>
          </figure>
        ))}
      </div>

      <p className="mt-5 text-[12px] text-driftwood">
        All images are verified Creative Commons / CC0 licensed stock photography documented in <code>MEDIA_LICENSES.md</code>.
      </p>

      <dialog
        ref={dialogRef}
        className="lightbox-dialog"
        aria-label={current ? current.caption : "Gallery lightbox"}
        onClose={() => setIdx(null)}
        {...({ closedby: "any" } as Record<string, string>)}
      >
        {current && (
          <div className="relative w-full h-full flex flex-col items-center justify-center p-4 sm:p-10">
            <button
              type="button"
              onClick={close}
              autoFocus
              aria-label="Close lightbox"
              className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 inline-flex items-center justify-center w-11 h-11 rounded-full bg-cream/10 border border-cream/25 text-cream hover:bg-cream/20 cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
            <div className="relative w-full max-w-5xl aspect-[16/10] max-h-[75svh]">
              <Image src={current.src} alt={current.alt} fill sizes="95vw" className="object-contain" />
            </div>
            <div className="mt-5 w-full max-w-5xl flex items-center justify-between gap-4 text-cream">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-champagne">
                  {current.category} · {(idx ?? 0) + 1} / {visible.length}
                </p>
                <h2 className="font-serif text-xl sm:text-2xl mt-0.5">{current.caption}</h2>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button type="button" onClick={prev} aria-label="Previous image" className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-cream/10 border border-cream/25 text-cream hover:bg-cream/20 cursor-pointer">
                  <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                </button>
                <button type="button" onClick={next} aria-label="Next image" className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-cream/10 border border-cream/25 text-cream hover:bg-cream/20 cursor-pointer">
                  <ChevronRight className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}

