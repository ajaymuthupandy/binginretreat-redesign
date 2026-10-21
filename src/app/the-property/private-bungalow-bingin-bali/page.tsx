import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Gallery from "@/components/Gallery";

export const metadata: Metadata = {
  title: "Bungalows",
  description: "6 private double-bedroom bungalows around the pool at Bingin Retreat, Bali. Boho-chic decor, twin or king beds.",
};

const photos = [
  ["bedroom-king", "King bed bedroom"],
  ["bath-vanity", "Teak bathroom vanity"],
  ["bedroom-batik", "Bedroom with batik linen"],
  ["bath-teak-2", "Bathroom"],
  ["bedroom-sea-green", "Bedroom"],
  ["bedroom-white", "Bedroom"],
  ["bedroom-twin", "Twin beds"],
  ["bedroom-green", "Bedroom with garden view"],
  ["bedroom-cushions-2", "Bedroom"],
  ["bedroom-cushions", "Bedroom"],
  ["bedroom-twin-lamp", "Twin bedroom"],
  ["bath-shower", "Shower"],
  ["bungalow-night", "Bungalow entrance at night"],
  ["bath-teak", "Bathroom"],
  ["bedroom-terrace", "Bedroom opening to terrace"],
  ["bedroom-batik-2", "Bedroom"],
  ["joglo-garden", "Bungalow in the garden"],
  ["joglo-night", "Bungalow lit at night"],
].map(([f, alt]) => ({ src: `/images/${f}.webp`, alt }));

export default function BungalowsPage() {
  return (
    <>
      {/* Hero — photo to the left edge, title + stats on solid ink */}
      <section className="bleed bg-ink [--a:53rem] [--b:34rem]">
        <div className="bleed-img-l relative min-h-[300px] lg:min-h-[560px]">
          <Image src="/images/bedroom-terrace.webp" alt="Bungalow bedroom opening to the garden" fill preload sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover" />
        </div>
        <div className="bleed-text-r flex flex-col justify-center py-10 lg:py-14">
          <h1 className="text-5xl font-bold text-white sm:text-6xl">Bungalows</h1>
          <p className="mt-3 text-lg text-white/75">Private bungalows &amp; entire house accommodation</p>
          <dl className="mt-8 grid grid-cols-3 gap-px bg-white/15">
            {[
              ["6", "Bungalows"],
              ["12", "Bedrooms"],
              ["6", "Baths"],
            ].map(([n, l]) => (
              <div key={l} className="bg-ink py-4 pr-3 first:pl-0 [&:not(:first-child)]:pl-4">
                <dt className="font-accent text-4xl text-blush">{n}</dt>
                <dd className="text-sm text-white/70">{l}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Intro — statement + flexible booking note */}
      <section className="relative py-12 md:py-16">
        <div className="mx-auto grid max-w-site gap-8 px-4 sm:px-6 lg:px-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
          <div>
            <h2 className="text-3xl font-bold leading-tight md:text-[2.6rem]">Boho chic, eclectic and full of life.</h2>
            <p className="mt-5 text-lg leading-relaxed">
              Six bungalows spaced around the pool, each with two bedrooms and an en-suite bathroom. Colourful fabrics, plants, rugs and
              sculptures mix old and new. Every bedroom has twin beds that join into a king.
            </p>
          </div>
          <ul className="grid content-center gap-px self-center bg-blush sm:grid-cols-2">
            {[
              ["Twin or king", "Beds join on request"],
              ["En-suite", "One bathroom per bungalow"],
              ["Air-conditioned", "No TV, no phone — just rest"],
              ["Boho chic", "Fabrics, plants, rugs, art"],
            ].map(([t, d]) => (
              <li key={t} className="bg-white p-5">
                <p className="font-display text-lg font-bold text-ink">{t}</p>
                <p className="text-sm">{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Gallery variant="masonry" photos={photos} />

      {/* Booking flexibility — last section: text on dark, photo filling the height (with the footer it fills one screen) */}
      <section className="page-end bleed bg-night text-white/75">
        <div className="bleed-text-l flex flex-col justify-center py-12 lg:py-16">
          <h2 className="text-3xl font-bold text-white md:text-4xl">You can book 10 or 12 bedrooms</h2>
          <p className="mt-4 text-lg leading-relaxed">
            Start with 10 and adjust to 12 — we are flexible in low season. With 10, the last bungalow stays closed and the place
            remains private to your group.
          </p>
          <p className="mt-6 border-l-2 border-blush pl-4">
            One bedroom per bungalow is slightly smaller: charge it 15% less or keep it for single occupancy.
          </p>
          <Link href="/contact" className="btn mt-8 self-start">
            Check availability
          </Link>
        </div>
        <div className="bleed-img-r relative min-h-72">
          <Image src="/images/bedroom-green.webp" alt="Bungalow bedroom with garden view" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        </div>
      </section>
    </>
  );
}
