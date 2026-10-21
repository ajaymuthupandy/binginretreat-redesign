import type { Metadata } from "next";
import Image from "next/image";
import EnquiryForm from "@/components/EnquiryForm";
import { Facebook, Instagram, Mail, Pin } from "@/components/Icons";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Bingin Retreat to check availability for your Bali retreat. Airport pick-up, transport and excursion prices.",
};

const transfers = [
  ["Up to 4 pax", "350K"],
  ["Up to 6 pax", "650K"],
  ["Up to 12 pax", "1,050K"],
];

export default function ContactPage() {
  return (
    <>
      {/* Details on ink (left), form on cream (right) — halves meet at the container centre */}
      <section className="bleed bg-cream lg:bg-[linear-gradient(90deg,var(--color-ink)_50%,var(--color-cream)_50%)]">
        <div className="bleed-text-l bleed-full flex flex-col bg-ink py-10 max-lg:px-4 sm:max-lg:px-6 lg:bg-transparent lg:py-12">
          <h1 className="text-5xl font-bold text-white sm:text-6xl">Contact Us</h1>
          <div className="mt-6 space-y-3 text-white/80">
            <a href={site.mapUrl} target="_blank" rel="noreferrer" className="flex gap-3 hover:text-white">
              <Pin className="mt-0.5 size-5 shrink-0 text-blush" />
              {site.address}
            </a>
            <a href={`mailto:${site.email}`} className="flex items-center gap-3 hover:text-white">
              <Mail className="size-5 shrink-0 text-blush" />
              {site.email}
            </a>
            <div className="flex gap-2 pt-2">
              <a href={site.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="grid size-10 place-items-center bg-white/10 hover:bg-blush hover:text-ink">
                <Instagram className="size-5" />
              </a>
              <a href={site.facebook} target="_blank" rel="noreferrer" aria-label="Facebook" className="grid size-10 place-items-center bg-white/10 hover:bg-blush hover:text-ink">
                <Facebook className="size-5" />
              </a>
            </div>
          </div>
          <div className="relative mt-8 min-h-56 flex-1">
            <Image src="/images/joglo-night.webp" alt="Joglo house lit at night" fill preload sizes="(min-width: 1024px) 34vw, 100vw" className="object-cover" />
          </div>
        </div>
        <div className="bleed-text-r py-10 lg:py-12">
          <h2 className="text-3xl font-bold">Ask your question</h2>
          <p className="mb-6 mt-2">Tell us about your group — we reply within 24 hours.</p>
          <EnquiryForm tone="cream" />
        </div>
      </section>

      {/* Practical info — last section, in the footer's dark tone. Photos sit above text, never under it */}
      <section className="page-end flex flex-col bg-night py-14 text-white/75 md:py-16">
        <div className="mx-auto grid w-full max-w-site flex-1 gap-10 px-4 sm:px-6 lg:px-10 lg:grid-cols-[1fr_1.6fr]">
          <div className="flex flex-col">
            <h2 className="text-3xl font-bold text-white md:text-4xl">Airport pick-up</h2>
            <p className="mt-3">Send us guests&apos; names, flight numbers and arrival times. About 45 min from Denpasar.</p>
            <table className="mt-6 w-full text-left">
              <tbody>
                {transfers.map(([c, p]) => (
                  <tr key={c} className="border-b border-white/10">
                    <th className="py-3 font-display font-semibold text-white/90">Car · {c}</th>
                    <td className="py-3 text-right font-accent text-lg text-blush">IDR {p}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="relative mt-6 min-h-40 flex-1">
              <Image src="/images/joglo-garden.webp" alt="Arriving at the villa" fill sizes="(min-width: 1024px) 30vw, 100vw" className="object-cover" />
            </div>
          </div>
          <div className="grid gap-1.5 sm:grid-cols-3">
            {[
              ["Scooters", "IDR 100K / day (Vario, Scoopy) or 185K / day (PCX, NMax). Book ahead.", "uluwatu-cliff"],
              ["Group excursions", "Minivan for 16: IDR 1,900K for 10 hrs, +100K per extra hour.", "temple-lotus"],
              ["Bed set-up", "Every room can be twin beds or a queen. Tell us how to prepare the villa.", "bedroom-twin"],
            ].map(([t, d, img]) => (
              <div key={t} className="flex flex-col bg-white/[0.06]">
                <div className="relative min-h-44 flex-1">
                  <Image src={`/images/${img}.webp`} alt="" fill sizes="(min-width: 1024px) 17vw, (min-width: 640px) 33vw, 100vw" className="object-cover" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-blush">{t}</h3>
                  <p className="mt-3 text-[15px] text-white/75">{d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
