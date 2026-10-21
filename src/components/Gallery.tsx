"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { Arrow, Close } from "./Icons";

export type Photo = { src: string; alt: string };

type Variant = "masonry" | "strip" | "bento";

export default function Gallery({ photos, variant }: { photos: Photo[]; variant: Variant }) {
  const [index, setIndex] = useState<number | null>(null);
  const close = useCallback(() => setIndex(null), []);
  const step = useCallback(
    (d: number) => setIndex((i) => (i === null ? i : (i + d + photos.length) % photos.length)),
    [photos.length],
  );

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [index, close, step]);

  const thumb = (p: Photo, i: number, className: string, sizes: string) => (
    <button
      key={p.src + i}
      type="button"
      onClick={() => setIndex(i)}
      className={`group relative block overflow-hidden bg-cream ${className}`}
      aria-label={`Open photo: ${p.alt}`}
    >
      <Image src={p.src} alt={p.alt} fill sizes={sizes} className="object-cover transition-transform duration-700 group-hover:scale-105" />
    </button>
  );

  return (
    <>
      {variant === "masonry" && (
        // Blocks of 6 landscape tiles: one large 3:2 + five 3:2 singles — wide photos stay wide
        <div className="space-y-1.5">
          {Array.from({ length: Math.ceil(photos.length / 6) }, (_, b) => (
            <div key={b} className="grid grid-cols-2 gap-1.5 md:grid-cols-3">
              {photos.slice(b * 6, b * 6 + 6).map((p, j) =>
                thumb(
                  p,
                  b * 6 + j,
                  [
                    `col-span-2 max-md:aspect-[3/2] md:row-span-2 ${b % 2 ? "md:col-start-2" : ""}`,
                    `aspect-[3/2] ${b % 2 ? "md:col-start-1 md:row-start-1" : ""}`,
                    `aspect-[3/2] ${b % 2 ? "md:col-start-1 md:row-start-2" : ""}`,
                    "aspect-[3/2]",
                    "aspect-[3/2]",
                    "aspect-[3/2] max-md:col-span-2 max-md:aspect-[2/1]",
                  ][j],
                  j === 0 ? "(min-width: 768px) 66vw, 100vw" : "(min-width: 768px) 33vw, 50vw",
                ),
              )}
            </div>
          ))}
        </div>
      )}

      {variant === "strip" && (
        <div className="no-scrollbar flex snap-x snap-mandatory gap-1.5 overflow-x-auto">
          {photos.map((p, i) =>
            thumb(p, i, "aspect-[4/3] w-[78vw] shrink-0 snap-start sm:w-[46vw] lg:w-[31vw]", "(min-width: 1024px) 31vw, 78vw"),
          )}
        </div>
      )}

      {variant === "bento" && (
        // One feature photo + four singles: fills 4×2 on desktop, 2×4 on mobile
        <div className="grid grid-cols-2 gap-1.5 [grid-auto-rows:170px] md:grid-cols-4 md:[grid-auto-rows:240px]">
          {photos.slice(0, 5).map((p, i) =>
            thumb(p, i, i === 0 ? "col-span-2 row-span-2" : "", i === 0 ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 50vw"),
          )}
        </div>
      )}

      {index !== null && (
        <div role="dialog" aria-modal aria-label="Photo viewer" className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4" onClick={close}>
          <div className="relative h-full max-h-[85vh] w-full max-w-6xl" onClick={(e) => e.stopPropagation()}>
            <Image src={photos[index].src} alt={photos[index].alt} fill sizes="100vw" className="object-contain" />
          </div>
          <button type="button" onClick={close} aria-label="Close" className="absolute right-4 top-4 grid size-11 place-items-center bg-white/10 text-white hover:bg-white/20">
            <Close className="size-6" />
          </button>
          <button type="button" onClick={(e) => { e.stopPropagation(); step(-1); }} aria-label="Previous photo" className="absolute left-3 top-1/2 grid size-12 -translate-y-1/2 place-items-center bg-white/10 text-white hover:bg-white/20">
            <Arrow className="size-6 rotate-180" />
          </button>
          <button type="button" onClick={(e) => { e.stopPropagation(); step(1); }} aria-label="Next photo" className="absolute right-3 top-1/2 grid size-12 -translate-y-1/2 place-items-center bg-white/10 text-white hover:bg-white/20">
            <Arrow className="size-6" />
          </button>
          <p className="absolute bottom-4 left-1/2 -translate-x-1/2 text-sm text-white/70">
            {index + 1} / {photos.length}
          </p>
        </div>
      )}
    </>
  );
}
