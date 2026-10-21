import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Gallery from "@/components/Gallery";
import { Arrow, Check } from "@/components/Icons";
import { MarginLeaves } from "@/components/Botanical";

export const metadata: Metadata = {
  title: "The Property",
  description: "A 12-bedroom eco lodge in Bingin, Bali with a private yoga shala, flower-shaped pool and spa. Prices 2026 and villa layout.",
};

const pavilions = [
  ["Main pavilion", "Living areas, guest kitchen, chef's kitchen, spa room and powder room"],
  ["6 bedroom pavilions", "Two bedrooms each, sharing one bathroom"],
  ["Yoga shala", "Open-air, facing the pool"],
];

const rules = [
  ["24", "guests maximum"],
  ["4", "nights minimum"],
  ["100%", "private shala access"],
  ["Chef", "or catering required for all guests"],
];

export default function PropertyPage() {
  return (
    <>
      {/* Hero — copy on blush beside a 3-photo mosaic */}
      <section className="bleed bg-blush [--a:36rem] [--b:51rem]">
        <div className="bleed-text-l flex flex-col justify-center py-12 lg:py-16">
          <h1 className="text-4xl font-bold sm:text-5xl">Create a retreat your guests will always remember</h1>
          <ul className="mt-7 space-y-3">
            {[
              "Book 12 or 10 bedrooms (10 in low season only)",
              "Your own yoga shala and private pool",
              "Walk to the beach, restaurants, spas and gyms",
            ].map((t) => (
              <li key={t} className="flex gap-3 font-display font-semibold text-ink">
                <Check className="mt-0.5 size-5 shrink-0" />
                {t}
              </li>
            ))}
          </ul>
          <Link href="/contact" className="btn mt-8 self-start">
            Enquire now
          </Link>
        </div>
        <div className="bleed-img-r grid min-h-[420px] grid-cols-2 grid-rows-[3fr_2fr] gap-1.5 lg:min-h-[600px]">
          <div className="relative col-span-2">
            <Image src="/images/pool-day.webp" alt="Pool and Joglo bungalows" fill preload sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover" />
          </div>
          <div className="relative">
            <Image src="/images/living-room.webp" alt="Living room pavilion" fill sizes="(min-width: 1024px) 30vw, 50vw" className="object-cover" />
          </div>
          <div className="relative">
            <Image src="/images/shala-mats.webp" alt="Yoga shala" fill sizes="(min-width: 1024px) 30vw, 50vw" className="object-cover" />
          </div>
        </div>
      </section>

      {/* Retreat essentials band */}
      <section className="bg-ink">
        <dl className="mx-auto grid max-w-site grid-cols-2 px-4 sm:px-6 lg:px-10 md:grid-cols-4">
          {rules.map(([n, l], i) => (
            <div key={l} className={`py-7 md:px-6 ${i > 0 ? "md:border-l md:border-white/10" : ""} max-md:odd:pr-4`}>
              <dt className="font-accent text-4xl text-blush">{n}</dt>
              <dd className="mt-1 text-sm text-white/70">{l}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Prices 2026 — ticket cards beside intro */}
      <section className="relative py-14 md:py-16">
        <div className="mx-auto grid max-w-site gap-10 px-4 sm:px-6 lg:px-10 lg:grid-cols-[1fr_1.25fr] lg:items-center">
          <div>
            <h2 className="text-3xl font-bold md:text-4xl">Prices 2026</h2>
            <p className="mt-4 text-lg leading-relaxed">
              Traditional Javanese Joglo houses in recycled teak, set in an expansive garden on the Bukit Peninsula. Built for yoga
              retreats, wellness getaways and family gatherings.
            </p>
            <p className="mt-4 text-sm">High season: July &amp; August, Christmas and New Year&apos;s Eve weeks.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="relative border border-blush bg-cream p-7">
              <p className="font-display text-sm font-semibold uppercase tracking-wider text-ink">10 bedrooms</p>
              <p className="mt-3 font-accent text-5xl text-ink">1500</p>
              <p className="text-stone">per night</p>
              <p className="mt-3 text-sm">Low season only</p>
            </div>
            <div className="relative bg-ink p-7 text-white">
              <p className="font-display text-sm font-semibold uppercase tracking-wider text-blush">12 bedrooms</p>
              <p className="mt-3 whitespace-nowrap font-accent text-[clamp(2rem,4vw,3rem)] leading-[1.2]">1700–1850</p>
              <p className="text-white/60">per night</p>
              <p className="mt-3 text-sm text-white/70">Low &amp; high season</p>
            </div>
          </div>
        </div>
      </section>

      <Gallery
        variant="strip"
        photos={[
          { src: "/images/joglo-garden.webp", alt: "Joglo house in the garden" },
          { src: "/images/lounge-corner.webp", alt: "Lounge corner" },
          { src: "/images/bar-kitchen.webp", alt: "Guest kitchen and bar" },
          { src: "/images/dining.webp", alt: "Dining pavilion" },
          { src: "/images/bedroom-green.webp", alt: "Bedroom" },
          { src: "/images/pool-night.webp", alt: "Pool at night" },
          { src: "/images/shala-wide.webp", alt: "Yoga shala" },
        ]}
      />

      {/* Layout — map with pavilion breakdown */}
      <section className="relative bg-cream py-14 md:py-16">
        <MarginLeaves side="right" align="center" />
        <div className="mx-auto grid max-w-site items-center gap-10 px-4 sm:px-6 lg:px-10 lg:grid-cols-[1.4fr_1fr]">
          <div className="bg-white p-4 sm:p-6">
            <Image src="/images/map.webp" alt="Bingin Retreat site layout" width={1400} height={1410} className="h-auto w-full" />
          </div>
          <div>
            <h2 className="text-3xl font-bold md:text-4xl">Bingin Retreat layout</h2>
            <p className="mt-3">One estate, eight pavilions.</p>
            <ol className="mt-6 space-y-5">
              {pavilions.map(([t, d], i) => (
                <li key={t} className="flex gap-4">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-blush font-accent text-ink">{i + 1}</span>
                  <div>
                    <p className="font-display text-lg font-bold text-ink">{t}</p>
                    <p className="text-[15px]">{d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Explore further — last section, in the footer's dark tone so the two read as one */}
      <section className="page-end flex flex-col bg-night">
        <div className="mx-auto grid w-full max-w-site flex-1 gap-1.5 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:px-10 md:py-16">
        {[
          { href: "/the-property/private-bungalow-bingin-bali", img: "/images/bedroom-batik.webp", t: "Bungalows", d: "6 bungalows · 12 bedrooms" },
          { href: "/the-property/yoga-retreat-bali", img: "/images/yoga-class.webp", t: "Yoga Shala", d: "70 m² open-air studio" },
        ].map((c) => (
          <Link key={c.href} href={c.href} className="group flex flex-col">
            <div className="relative min-h-64 flex-1 overflow-hidden">
              <Image src={c.img} alt="" fill sizes="50vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
            </div>
            <div className="flex items-center justify-between gap-4 bg-white/[0.06] px-6 py-5 sm:px-8">
              <div>
                <h2 className="text-2xl font-bold text-white md:text-3xl">{c.t}</h2>
                <p className="mt-0.5 text-white/70">{c.d}</p>
              </div>
              <span className="grid size-11 place-items-center bg-blush text-ink transition-transform group-hover:translate-x-1">
                <Arrow className="size-5" />
              </span>
            </div>
          </Link>
        ))}
        </div>
      </section>
    </>
  );
}
