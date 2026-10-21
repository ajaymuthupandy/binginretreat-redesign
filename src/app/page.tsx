import Image from "next/image";
import Link from "next/link";
import SpacesShowcase from "@/components/SpacesShowcase";
import { Frond, MarginLeaves } from "@/components/Botanical";
import { Bed, Check, Facebook, Instagram, Lotus, Pin, Star, Utensils } from "@/components/Icons";
import { exclusions, included, reviews, site } from "@/lib/site";

const facts = [
  { k: "Bingin, Bali", v: "3 min walk to the beach", Icon: Pin },
  { k: "12 rooms", v: "Up to 24 guests", Icon: Bed },
  { k: "Yoga shala", v: "Private, 70 m²", Icon: Lotus },
  { k: "Healthy food", v: "Chef or catering", Icon: Utensils },
];

export default function Home() {
  return (
    <>
      {/* Hero — warm plaster panel with palm fronds, video filling the right side */}
      <section className="bleed relative overflow-hidden bg-[radial-gradient(ellipse_at_30%_40%,#fbf3ea_0%,#f3e4d6_55%,#ecd9c8_100%)] [--a:42rem] [--b:45rem]">
        {/* Botanical decoration — line-art fronds, kept to the empty margin */}
        <div aria-hidden className="bleed-full pointer-events-none absolute inset-y-0 left-0 hidden w-[calc((100%-87rem)/2-1.5rem)] overflow-hidden min-[1700px]:block">
          <Frond className="absolute -left-24 -top-16 h-[62%] rotate-[140deg] text-blush-deep" bend={60} spread={88} />
          <Frond className="absolute -bottom-12 -left-16 h-[52%] rotate-[20deg] text-blush-deep" bend={-55} spread={70} leaflets={22} />
          <Frond className="absolute -bottom-10 left-10 h-[40%] rotate-[-6deg] text-blush-deep/55" bend={45} spread={58} leaflets={18} />
        </div>
        {/* Narrower screens: a small line-art spray in the free space under the buttons */}
        <div aria-hidden className="bleed-full pointer-events-none absolute bottom-0 left-0 h-[min(9.5rem,18%)] w-[min(24rem,48%)] min-[1700px]:hidden max-lg:hidden">
          <Frond className="absolute bottom-0 left-[38%] h-[120%] origin-bottom -rotate-[38deg] text-blush-deep" bend={-30} spread={60} leaflets={18} />
          <Frond className="absolute bottom-0 left-[42%] h-[135%] origin-bottom rotate-[6deg] text-blush-deep/70" bend={25} spread={60} leaflets={18} />
          <Frond className="absolute bottom-0 left-[46%] h-[110%] origin-bottom rotate-[44deg] text-blush-deep/50" bend={30} spread={56} leaflets={16} />
        </div>

        <div className="bleed-text-l relative flex flex-col justify-center pb-20 pt-12 lg:min-h-[calc(100svh-72px-104px)] lg:py-20">
          <h1 className="text-[2.5rem] font-light leading-[1.08] tracking-tight text-ink sm:text-6xl lg:text-[3.6rem] xl:text-[4rem]">
            Your private retreat
            <br />
            in Bingin, Bali
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-stone">
            A relaxed eco-retreat minutes from the beach, with cosy rooms, a private yoga shala and everything your group needs to
            unwind.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/contact" className="btn btn-dark">
              Ask for vacancy
            </Link>
            <Link href="/the-property" className="btn btn-outline">
              Explore the villa
            </Link>
          </div>
        </div>

        <div className="bleed-img-r relative min-h-[46svh] lg:min-h-0">
          <video
            className="absolute inset-0 h-full w-full object-cover"
            src="/video/hero.mp4"
            poster="/images/hero-poster.jpg"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
          />
        </div>
      </section>

      {/* Facts bar — line icons, dividers, social icons at the end */}
      <section className="border-b border-blush bg-[#fbf5ef]">
        <div className="mx-auto flex max-w-site flex-col px-4 sm:px-6 lg:px-10 lg:flex-row lg:items-center">
          <ul className="grid flex-1 grid-cols-2 lg:grid-cols-4">
            {facts.map(({ k, v, Icon }, i) => (
              <li
                key={k}
                className={`flex items-center gap-4 border-blush-deep/30 py-5 lg:py-7 ${i > 0 ? "lg:border-l lg:pl-8" : ""} ${i % 2 === 1 ? "max-lg:border-l max-lg:pl-4" : ""} ${i > 1 ? "max-lg:border-t" : ""}`}
              >
                <Icon className="size-9 shrink-0 text-[#a0785c]" />
                <div>
                  <p className="font-display font-semibold text-ink">{k}</p>
                  <p className="text-sm">{v}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="flex gap-5 border-blush-deep/30 py-4 text-ink lg:border-l lg:py-0 lg:pl-10">
            <a href={site.facebook} target="_blank" rel="noreferrer" aria-label="Facebook" className="transition-colors hover:text-blush-deep">
              <Facebook className="size-5" />
            </a>
            <a href={site.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="transition-colors hover:text-blush-deep">
              <Instagram className="size-5" />
            </a>
          </div>
        </div>
      </section>

      {/* Overview — photo pair + key numbers */}
      <section className="relative py-14 md:py-16">
        <MarginLeaves side="right" align="center" />
        <div className="mx-auto grid max-w-site items-center gap-10 px-4 sm:px-6 lg:px-10 lg:grid-cols-2 lg:gap-14">
          <div className="grid grid-cols-[3fr_2fr] gap-1.5">
            <div className="relative aspect-[3/4]">
              <Image src="/images/bingin-aerial.webp" alt="Aerial view of Bingin's cliffs and surf" fill sizes="(min-width: 1024px) 28vw, 58vw" className="object-cover" />
            </div>
            <div className="grid gap-1.5">
              <div className="relative">
                <Image src="/images/pool-aerial.webp" alt="The flower-shaped pool from above" fill sizes="(min-width: 1024px) 18vw, 40vw" className="object-cover" />
              </div>
              <div className="relative">
                <Image src="/images/joglo-garden.webp" alt="Joglo house in the garden" fill sizes="(min-width: 1024px) 18vw, 40vw" className="object-cover" />
              </div>
            </div>
          </div>
          <div>
            <h2 className="font-accent text-4xl text-ink md:text-5xl">Bingin retreat overview</h2>
            <p className="mt-5 text-lg leading-relaxed">
              An eco-inspired estate on the Bukit Peninsula, walking distance to Bingin Beach. Traditional Javanese Joglo houses in
              recycled teak, a yoga shala and a flower-shaped lagoon pool — made for yoga retreats, corporate and family gatherings.
            </p>
            <dl className="mt-8 grid grid-cols-2 gap-px bg-blush">
              {[
                ["12", "bedrooms in 6 bungalows"],
                ["24", "guests maximum"],
                ["10 min", "to Padang Padang & Dreamland"],
                ["4 nights", "minimum retreat stay"],
              ].map(([n, l]) => (
                <div key={l} className="bg-white p-5">
                  <dt className="font-accent text-3xl text-ink">{n}</dt>
                  <dd className="mt-1 text-sm">{l}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Spaces — interactive list + image */}
      <SpacesShowcase />

      {/* Included — photo to the left edge, list aligned to the container */}
      <section className="bleed bg-cream">
        <div className="bleed-img-l relative min-h-[280px]">
          <Image src="/images/pool-loungers.webp" alt="Teak sun-beds by the pool" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        </div>
        <div className="bleed-text-r py-12 lg:py-14">
          <h2 className="text-3xl font-bold md:text-4xl">What is included ?</h2>
          <ul className="mt-6 grid gap-x-8 gap-y-3 sm:grid-cols-2">
            {included.map((i) => (
              <li key={i} className="flex items-start gap-3 font-display text-[15px] font-semibold text-ink">
                <Check className="mt-0.5 size-5 shrink-0 text-ink" />
                {i}
              </li>
            ))}
          </ul>
          <h3 className="mt-8 text-xl font-bold">Available on request</h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {exclusions.map((e) => (
              <li key={e} className="border border-blush-deep/50 bg-white px-3 py-1.5 text-sm text-ink">
                {e}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Reviews */}
      <section className="relative bg-blush py-14 md:py-16">
        <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-3xl font-bold md:text-4xl">Guests like us</h2>
            <p className="flex items-center gap-1.5 font-display font-semibold text-ink">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-4" />
              ))}
              <span className="ml-1">Google reviews</span>
            </p>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {reviews.map((r) => (
              <figure key={r.name} className="flex flex-col justify-between bg-white p-6">
                <blockquote className="text-[15px] leading-relaxed">“{r.text}”</blockquote>
                <figcaption className="mt-5 border-t border-blush pt-4">
                  <p className="font-display font-bold text-ink">{r.name}</p>
                  <p className="text-xs uppercase tracking-wider">{r.date}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

    </>
  );
}
