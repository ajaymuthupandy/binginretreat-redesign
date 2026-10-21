import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { included } from "@/lib/site";
import { MarginLeaves } from "@/components/Botanical";

export const metadata: Metadata = {
  title: "Surf Retreat",
  description: "Host your surf retreat in Bingin, Bali. Walk to Bingin and Impossibles; Uluwatu, Padang Padang and Dreamland 5 minutes away.",
};

const spots = [
  ["Bingin", "Walk"],
  ["Impossibles", "Walk"],
  ["Dreamland", "5 min"],
  ["Balangan", "5 min"],
  ["Padang Padang", "5 min"],
  ["Uluwatu", "5 min"],
];

export default function SurfPage() {
  return (
    <>
      {/* Hero — giant word and stats on white, wave photo full width below */}
      <section>
        <div className="mx-auto flex max-w-site flex-col gap-6 px-4 py-8 sm:px-6 lg:px-10 md:flex-row md:items-end md:justify-between md:py-10">
          <div>
            <h1 className="text-[26vw] font-black leading-[0.8] tracking-tight md:text-[10rem]">Surf</h1>
            <p className="mt-3 text-xl text-ink md:text-2xl">Surf retreats &amp; surf groups</p>
          </div>
          <dl className="grid grid-cols-3 gap-px bg-blush">
            {[
              ["6", "Bungalows"],
              ["6", "Baths"],
              ["24", "Guests, shared"],
            ].map(([n, l]) => (
              <div key={l} className="bg-white px-5 py-3 md:px-7">
                <dt className="font-accent text-4xl text-ink">{n}</dt>
                <dd className="text-xs">{l}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="relative h-[42svh] min-h-[260px] md:h-[52svh]">
          <Image src="/images/surfer.webp" alt="Surfer carrying her board along the beach" fill preload sizes="100vw" className="object-cover object-[50%_12%]" />
        </div>
      </section>

      {/* Spots — distance table beside aerial */}
      <section className="bleed">
        <div className="bleed-text-l py-12 lg:py-14">
          <h2 className="text-3xl font-bold md:text-4xl">The right wave, every day</h2>
          <p className="mt-4 leading-relaxed">
            Depending on swell and tide, there is always a spot that works — for beginners and seasoned surfers alike.
          </p>
          <ul className="mt-6 grid grid-cols-2 gap-px bg-blush">
            {spots.map(([s, d]) => (
              <li key={s} className="flex items-center justify-between bg-white px-4 py-3">
                <span className="font-display font-semibold text-ink">{s}</span>
                <span className={`whitespace-nowrap px-2 py-0.5 text-xs ${d === "Walk" ? "bg-ink text-white" : "bg-cream text-ink"}`}>{d}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="bleed-img-r relative min-h-[320px]">
          <Image src="/images/bingin-aerial.webp" alt="Bingin reef from above" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        </div>
      </section>

      {/* Rooms — photo trio with configuration notes underneath */}
      <section className="relative bg-cream py-14 md:py-16">
        <MarginLeaves side="right" align="center" />
        <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-3 gap-1.5">
            {["bedroom-twin", "bedroom-batik-3", "bedroom-batik"].map((f) => (
              <div key={f} className="relative aspect-[4/3]">
                <Image src={`/images/${f}.webp`} alt="Bungalow bedroom" fill sizes="33vw" className="object-cover" />
              </div>
            ))}
          </div>
          <div className="mt-8 grid gap-8 md:grid-cols-3">
            <div>
              <h3 className="text-xl font-bold">Bed configuration</h3>
              <p className="mt-2">Each bungalow: 2 bedrooms × 2 single beds that join seamlessly. 4 guests max.</p>
            </div>
            <div>
              <h3 className="text-xl font-bold">Occupancy</h3>
              <p className="mt-2">6 bungalows for up to 24 people in shared rooms.</p>
            </div>
            <div>
              <h3 className="text-xl font-bold">Luxury set-up</h3>
              <p className="mt-2">Turn the second bedroom into a private lounge with sofas, coffee table and desk.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Included as a chip band */}
      <section className="py-10">
        <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-10">
          <h2 className="text-2xl font-bold">What is included ?</h2>
          <ul className="mt-5 flex flex-wrap gap-2">
            {included.map((i) => (
              <li key={i} className="border border-blush-deep/50 bg-cream px-3 py-1.5 text-sm text-ink">
                {i}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Lessons — last section: text on dark, photo filling the height (with the footer it fills one screen) */}
      <section className="page-end bleed bg-night text-white/75">
        <div className="bleed-text-l flex flex-col justify-center py-12 lg:py-16">
          <h2 className="text-3xl font-bold text-white md:text-4xl">No instructor? We&apos;ve got you.</h2>
          <p className="mt-4 text-lg leading-relaxed">
            Group or individual lessons for every level with some of the island&apos;s most respected instructors. Boards included.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/contact" className="btn">
              Book this retreat
            </Link>
            <Link href="/booking-terms" className="btn btn-ghost">
              Booking terms
            </Link>
          </div>
        </div>
        <div className="bleed-img-r relative min-h-72">
          <Image src="/images/surf-lesson.webp" alt="Surf lesson on the beach" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        </div>
      </section>
    </>
  );
}
