import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Gallery from "@/components/Gallery";

export const metadata: Metadata = {
  title: "Yoga Shala",
  description: "A private 70 m² open-air yoga shala by the pool at Bingin Retreat, Bali. Mats, blocks, bolsters, straps and sound system included.",
};

const kit = ["Yoga mats", "Blocks", "Bolsters", "Straps", "Sound system"];

export default function YogaPage() {
  return (
    <>
      {/* Hero — panoramic photo, cream title band below */}
      <section className="relative">
        <div className="relative h-[46svh] min-h-[300px] md:h-[60svh]">
          <Image src="/images/shala-wide.webp" alt="The yoga shala with mats laid out" fill preload sizes="100vw" className="object-cover" />
        </div>
        <div className="bg-cream">
          <div className="mx-auto grid max-w-site px-4 sm:px-6 lg:px-10 md:grid-cols-[1.2fr_1fr]">
            <div className="py-8 md:py-10 md:pr-10">
              <h1 className="text-5xl font-bold sm:text-6xl">Yoga shala</h1>
              <p className="mt-4 text-lg leading-relaxed">
                An open-plan pavilion by the pool with lovely garden views — yours privately for daily yoga and meditation.
              </p>
            </div>
            <div className="flex flex-wrap content-center gap-2 border-t border-blush py-8 md:border-l md:border-t-0 md:py-10 md:pl-10">
              <p className="mb-1 w-full font-display font-bold text-ink">Equipped with</p>
              {kit.map((k) => (
                <span key={k} className="bg-white px-3 py-1.5 text-sm text-ink">
                  {k}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Gallery
        variant="bento"
        photos={[
          { src: "/images/yoga-class.webp", alt: "Group yoga class in the shala" },
          { src: "/images/yoga-mat.webp", alt: "Practice on the mat" },
          { src: "/images/shala-empty.webp", alt: "The empty shala" },
          { src: "/images/yoga-stretch.webp", alt: "Stretching" },
          { src: "/images/yoga-mats-closeup.webp", alt: "Rolled yoga mats" },
        ]}
      />

      {/* Numbers — last section: text on dark, photo filling the height (with the footer it fills one screen) */}
      <section className="page-end bleed bg-night text-white/75">
        <div className="bleed-text-l flex flex-col justify-center py-12 lg:py-16">
          <h2 className="text-3xl font-bold text-white md:text-4xl">Yours for the whole stay</h2>
          <dl className="mt-8 grid grid-cols-3 gap-1.5">
            {[
              ["70 m²", "Open-air space"],
              ["24", "Guests max"],
              ["4 nights", "Minimum stay"],
            ].map(([n, l]) => (
              <div key={l} className="bg-white/[0.06] px-4 py-5">
                <dt className="font-accent text-3xl font-light text-white md:text-4xl">{n}</dt>
                <dd className="mt-1 text-sm text-white/60">{l}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6">
            Using our chef services or catering is required for all retreat guests.{" "}
            <Link href="/services/chef-or-catering-menu" className="font-semibold text-blush underline decoration-blush/60 underline-offset-4">
              See the menu
            </Link>
          </p>
        </div>
        <div className="bleed-img-r relative min-h-72">
          <Image src="/images/shala-mats.webp" alt="Mats laid out in the yoga shala" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        </div>
      </section>
    </>
  );
}
