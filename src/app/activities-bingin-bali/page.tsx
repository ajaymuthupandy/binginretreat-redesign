import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Activities",
  description: "Things to do from Bingin Retreat: Uluwatu temple & Kecak dance, surf lessons, Balinese offering class, mala and clay workshops.",
};

const activities = [
  { t: "Uluwatu temple & Kecak dance", d: "Cliff-top temple 15–20 min away. Kecak at sunset, 6pm & 7pm. Booking recommended.", img: "uluwatu-sunset" },
  { t: "Surf lessons", d: "Group or private, all levels. Instructor and board included.", img: "surf-lesson" },
  { t: "Balinese offering class", d: "Make canang sari and banten saiban with a local friend. Min. 4.", img: "offering-flowers" },
  { t: "Mala-making workshop", d: "108 beads, Japa practice and a blessing by a Hindu priest. Min. 4.", img: "temple-lotus" },
  { t: "Breath through clay", d: "1.5 hr clay workshop for reflection and creative connection. Min. 4.", img: "bali-sand" },
  { t: "And more…", d: "Sound healing, macramé, cooking class. Quotes on request.", img: "group-dinner" },
];

export default function ActivitiesPage() {
  return (
    <>
      {/* Hero — four-photo collage with title tile in the middle */}
      <section className="grid grid-cols-2 gap-1.5 md:grid-cols-4 md:grid-rows-2 [grid-auto-rows:150px] md:[grid-auto-rows:minmax(200px,30svh)]">
        <div className="relative md:row-span-2">
          <Image src="/images/surfer.webp" alt="Surfer walking on the beach" fill preload sizes="25vw" className="object-cover" />
        </div>
        <div className="relative">
          <Image src="/images/uluwatu-cliff.webp" alt="Uluwatu cliffs" fill preload sizes="25vw" className="object-cover" />
        </div>
        <div className="col-span-2 row-span-2 flex flex-col justify-center bg-blush p-6 max-md:order-first sm:p-8 md:col-span-1">
          <h1 className="text-5xl font-bold">Activities</h1>
          <p className="mt-3">Beaches, temples and workshops — all close to the villa.</p>
          <Link href="/contact" className="btn btn-dark mt-6 self-start">
            Inquire now
          </Link>
        </div>
        <div className="relative md:row-span-2">
          <Image src="/images/temple-monkey.webp" alt="Temple guardian monkey" fill sizes="25vw" className="object-cover" />
        </div>
        <div className="relative">
          <Image src="/images/bali-sand.webp" alt="Bali written in sand" fill sizes="25vw" className="object-cover" />
        </div>
      </section>

      {/* Around Bingin — split text with inset photo */}
      <section className="relative py-12 md:py-16">
        <div className="mx-auto grid max-w-site gap-8 px-4 sm:px-6 lg:px-10 md:grid-cols-2 md:gap-14">
          <div>
            <h2 className="text-3xl font-bold md:text-4xl">Around Bingin</h2>
            <p className="mt-4 text-lg leading-relaxed">
              World-famous waves, swimming at low tide and a secluded cliffside beach. Uluwatu Temple, Dreamland, Padang Padang and
              Balangan are all within easy reach.
            </p>
          </div>
          <div className="flex items-center gap-5 bg-cream p-5">
            <div className="relative aspect-square w-28 shrink-0 sm:w-36">
              <Image src="/images/bingin-aerial.webp" alt="" fill sizes="144px" className="object-cover" />
            </div>
            <p className="text-[15px]">
              Once you book, we share our guest book with all our favourite places and recommendations.
            </p>
          </div>
        </div>
      </section>

      {/* Activities — photo cards with text on solid ground, 3 × 2 + info pack row */}
      <section className="mx-auto max-w-site px-4 pb-10 sm:px-6 lg:px-10 md:pb-12">
        <div className="grid gap-1.5 sm:grid-cols-2 lg:grid-cols-3">
          {activities.map((a) => (
            <article key={a.t} className="group flex flex-col bg-cream">
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image src={`/images/${a.img}.webp`} alt="" fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="flex-1 p-5">
                <h3 className="text-xl font-bold">{a.t}</h3>
                <p className="mt-1.5 text-[15px]">{a.d}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Info pack — text on solid dark, photo beside it to the screen edge */}
      <section className="page-end bleed bg-night text-white/75">
        <div className="bleed-text-l flex flex-col justify-center py-12 lg:py-16">
          <h2 className="text-3xl font-bold text-white md:text-4xl">Bingin Retreat info pack</h2>
          <p className="mt-4 text-lg">Prices vary with group size and location (villa or outside). We send a proper quote on request.</p>
          <ul className="mt-6 grid gap-1.5 sm:grid-cols-2">
            {[
              ["Workshops", "Minimum 4 participants"],
              ["Surf lessons", "Instructor & board included"],
              ["Uluwatu", "15–20 min drive · Kecak at sunset"],
              ["Bingin beach", "3 min walk + 150 steps"],
            ].map(([t, d]) => (
              <li key={t} className="bg-white/[0.06] px-5 py-4">
                <p className="font-display font-semibold text-white">{t}</p>
                <p className="text-sm text-white/60">{d}</p>
              </li>
            ))}
          </ul>
          <a href={`mailto:${site.email}?subject=Info%20pack%20request`} className="btn mt-8 self-start">
            Request it
          </a>
        </div>
        <div className="bleed-img-r relative min-h-64 lg:min-h-[360px]">
          <Image src="/images/uluwatu-cliff.webp" alt="Uluwatu cliffs above the Indian Ocean" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        </div>
      </section>
    </>
  );
}
