import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MarginLeaves } from "@/components/Botanical";

export const metadata: Metadata = {
  title: "In-Villa Spa",
  description: "In-villa spa menu at Bingin Retreat: Balinese massage, warm stone, facial, foot and head & shoulder treatments.",
};

const treatments = [
  { name: "Traditional Balinese Massage", text: "Stretching and acupressure with aromatherapy oils. Ideal for aching muscles.", p60: "185K", p90: "225K" },
  { name: "Warm Stone Massage", text: "Warm black river stones on the body's energy points to release tension.", p60: "210K", p90: "295K" },
  { name: "Head & Shoulder Massage", text: "Eases tension in the shoulders, neck and head. A great stress reliever.", p60: "210K", p90: "295K" },
  { name: "Traditional Facial", text: "Soothes and rejuvenates sun-kissed skin, with a hand or foot massage during the mask.", p60: "185K", p90: "225K" },
  { name: "Foot Massage", text: "A stimulating massage to release tiredness after a long walk.", p60: "185K", p90: "225K" },
];

export default function SpaPage() {
  return (
    <>
      {/* Hero — photo | title column | photo, nothing layered */}
      <section className="grid grid-cols-2 md:grid-cols-[1fr_minmax(18rem,0.8fr)_1fr]">
        <div className="col-span-2 flex flex-col items-center justify-center bg-blush px-6 py-10 text-center md:col-span-1 md:col-start-2 md:row-start-1">
          <Image src="/images/logo.png" alt="" width={96} height={96} className="size-20 md:size-24" />
          <h1 className="mt-5 text-4xl font-bold md:text-5xl">In-Villa Spa</h1>
          <p className="mt-2 text-ink">Indulge yourself</p>
        </div>
        <div className="relative h-56 sm:h-72 md:col-start-1 md:row-start-1 md:h-[46svh] md:max-h-[480px] md:min-h-[340px]">
          <Image src="/images/spa-flowers.webp" alt="Flowers prepared for a treatment" fill preload sizes="(min-width: 768px) 36vw, 50vw" className="object-cover" />
        </div>
        <div className="relative h-56 sm:h-72 md:col-start-3 md:row-start-1 md:h-[46svh] md:max-h-[480px] md:min-h-[340px]">
          <Image src="/images/spa-room.webp" alt="The spa room with two massage tables" fill preload sizes="(min-width: 768px) 36vw, 50vw" className="object-cover" />
        </div>
      </section>

      {/* Price list with dotted leaders */}
      <section className="relative py-14 md:py-16">
        <MarginLeaves side="left" align="center" />
        <div className="mx-auto grid max-w-site gap-10 px-4 sm:px-6 lg:px-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <div>
            <h2 className="text-3xl font-bold md:text-4xl">Spa menu</h2>
            <p className="mt-4 leading-relaxed">A dedicated spa room with its own rain-shower bathroom, right in the villa.</p>
            <ul className="mt-6 space-y-3 border-t border-blush pt-6">
              {["Two massage tables", "Private rain-shower bathroom", "60 or 90 minute sessions"].map((t) => (
                <li key={t} className="flex items-center gap-3 font-display font-semibold text-ink">
                  <span className="size-1.5 rounded-full bg-blush-deep" />
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="mb-2 hidden justify-end gap-8 pr-1 font-display text-sm font-semibold text-ink sm:flex">
              <span className="w-14 text-right">60 min</span>
              <span className="w-14 text-right">90 min</span>
            </div>
            <ul className="divide-y divide-blush border-y border-blush">
              {treatments.map((t) => (
                <li key={t.name} className="py-5">
                  <div className="flex items-baseline gap-3">
                    <h3 className="font-display text-xl font-bold">{t.name}</h3>
                    <span className="mb-1 flex-1 border-b-2 border-dotted border-blush-deep/60" />
                    <span className="font-accent text-ink sm:w-14 sm:text-right">{t.p60}</span>
                    <span className="font-accent text-ink sm:ml-5 sm:w-14 sm:text-right">{t.p90}</span>
                  </div>
                  <p className="mt-1.5 max-w-xl text-[15px]">{t.text}</p>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-right text-xs">Prices in IDR · K = thousand</p>
          </div>
        </div>
      </section>

      {/* Extras + practical notes — last section: text on dark, photo filling the height (with the footer it fills one screen) */}
      <section className="page-end bleed bg-night text-white/75">
        <div className="bleed-text-l flex flex-col justify-center py-12 lg:py-16">
          <h2 className="text-3xl font-bold text-white md:text-4xl">Also available</h2>
          <ul className="mt-5 flex flex-wrap gap-2">
            {["Reflexology", "Shiatsu", "Aromatherapy", "Coconut massage"].map((t) => (
              <li key={t} className="border border-white/15 px-3 py-1.5 text-sm text-white/85">
                {t}
              </li>
            ))}
          </ul>
          <div className="mt-8 space-y-4">
            <p className="border-l-2 border-blush pl-4">Book at least 45 minutes before your treatment.</p>
            <p className="border-l-2 border-blush pl-4">Rates per person, paid at the end of your stay. Tipping is at your discretion.</p>
          </div>
          <Link href="/contact" className="btn mt-8 self-start">
            Ask about treatments
          </Link>
        </div>
        <div className="bleed-img-r relative min-h-72">
          <Image src="/images/bath-shower.webp" alt="Rain-shower bathroom" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        </div>
      </section>
    </>
  );
}
