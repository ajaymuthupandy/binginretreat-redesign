import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";
import { MarginLeaves } from "@/components/Botanical";

export const metadata: Metadata = {
  title: "Policies & FAQ",
  description: "Everything to know before your Bingin retreat: getting here, weather, the beach, money, visa and the All Indonesia arrival card.",
};

const groups = [
  {
    id: "area",
    title: "The area",
    img: "temple-lotus",
    items: [
      ["Restaurants", "Clifftop fine dining with ocean views, plus laid-back warungs and healthy cafés along Jalan Raya Uluwatu and Labuansait."],
      ["Bars & lounges", "Some of Bali's best beach clubs and clifftop pools — sunset DJ sets and live music several nights a week."],
      ["Arts & culture", "Pura Luhur Uluwatu, one of Bali's most important temples, sits nearby. The area was made famous by the 1971 surf film Morning of the Earth."],
      ["Fitness & pilates", "Bingin and Uluwatu are full of studios and gyms, many with cafés for a post-workout refuel."],
      ["Shopping", "Small boutiques and beautiful concept stores have joined the surf shops."],
    ],
  },
  {
    id: "beach",
    title: "Beach & surf",
    img: "surf-barrel",
    items: [
      ["Surf", "Padang Padang, Impossibles, Bingin and Dreamland are world-class breaks. Plenty of surf schools for beginners."],
      ["The ocean", "Bingin beach is a 3 min walk through the village, then about 150 steps down the cliff. Other spots are 10 min by scooter."],
      ["Weather", "Dry season April–October (about 31°C), wet season November–March. The Bukit is the driest part of Bali."],
    ],
  },
  {
    id: "travel",
    title: "Travel & practical",
    img: "pool-aerial-2",
    items: [
      ["Getting here", "Fly into Denpasar airport — about 45 min by car. We can arrange your transfer."],
      ["Money & language", "Indonesian Rupiah (Rp). Bahasa Indonesia and Balinese are spoken."],
      ["Passport & visa", "Passport valid 6 months after arrival. Check which visa applies to your nationality."],
      ["All Indonesia arrival card", "Free online form at allindonesia.imigrasi.go.id, within 3 days before arrival. You receive a QR code to show at immigration. It is not a visa."],
      ["Electricity", "Two-pin European-style sockets. Bring an adapter from the UK, US, Australia and most of Asia."],
      ["Health & safety", "Bali is fairly safe. Travel insurance covering medical evacuation is essential."],
    ],
  },
];

export default function FaqPage() {
  return (
    <>
      {/* Compact title band with photo edge */}
      <section className="bleed bg-cream [--a:51rem] [--b:36rem]">
        <div className="bleed-text-l py-12 md:py-14">
          <h1 className="text-5xl font-bold sm:text-6xl">Policies &amp; F.A.Q.</h1>
          <p className="mt-4 max-w-xl text-lg leading-relaxed">
            Running a retreat abroad can be challenging. Our goal is to help at every step so you can focus on teaching and sharing.
          </p>
          <nav aria-label="FAQ sections" className="mt-6 flex flex-wrap gap-2">
            {groups.map((g) => (
              <a key={g.id} href={`#${g.id}`} className="bg-white px-4 py-2 font-display text-sm font-semibold text-ink hover:bg-blush">
                {g.title}
              </a>
            ))}
          </nav>
        </div>
        <div className="bleed-img-r relative min-h-56">
          <Image src="/images/uluwatu-sunset.webp" alt="Sunset over Uluwatu" fill preload sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" />
        </div>
      </section>

      {/* Accordions with sticky group titles */}
      <section className="relative pb-10 pt-12 md:pb-12 md:pt-14">
        <MarginLeaves side="right" align="top" />
        <div className="mx-auto max-w-site space-y-10 px-4 sm:px-6 lg:px-10">
          {groups.map((g) => (
            <div key={g.id} id={g.id} className="grid scroll-mt-24 gap-4 md:grid-cols-[16rem_1fr] md:gap-10">
              <div className="md:self-start">
                <h2 className="text-2xl font-bold">{g.title}</h2>
                <div className="relative mt-4 hidden aspect-[4/3] md:block">
                  <Image src={`/images/${g.img}.webp`} alt="" fill sizes="16rem" className="object-cover" />
                </div>
              </div>
              <div className="border-t border-blush">
                {g.items.map(([q, a]) => (
                  <details key={q} className="group border-b border-blush">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-display text-lg font-semibold text-ink [&::-webkit-details-marker]:hidden">
                      {q}
                      <span className="grid size-8 shrink-0 place-items-center rounded-full bg-cream text-xl transition-transform group-open:rotate-45">+</span>
                    </summary>
                    <p className="max-w-3xl pb-5 leading-relaxed">{a}</p>
                  </details>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Still have a question — text on solid dark, photo beside it to the screen edge */}
      <section className="page-end bleed bg-night text-white/75">
        <div className="bleed-text-l flex flex-col justify-center py-12 lg:py-16">
          <h2 className="text-3xl font-bold text-white md:text-4xl">Still have a question?</h2>
          <p className="mt-4 text-lg">
            Write to us at{" "}
            <a href={`mailto:${site.email}`} className="text-blush underline decoration-blush/50 underline-offset-4">
              {site.email}
            </a>{" "}
            — we reply within 24 hours.
          </p>
          <ul className="mt-6 grid gap-1.5 sm:grid-cols-2">
            {[
              ["From the airport", "About 45 min — we arrange transfers"],
              ["Check-in / out", "3PM – 11PM · by 11AM"],
              ["Group size", "Up to 24 guests"],
              ["Minimum stay", "4 nights for retreats"],
            ].map(([t, d]) => (
              <li key={t} className="bg-white/[0.06] px-5 py-4">
                <p className="font-display font-semibold text-white">{t}</p>
                <p className="text-sm text-white/60">{d}</p>
              </li>
            ))}
          </ul>
          <Link href="/contact" className="btn mt-8 self-start">
            Contact us
          </Link>
        </div>
        <div className="bleed-img-r relative min-h-64 lg:min-h-[360px]">
          <Image src="/images/pool-dusk.webp" alt="The pool and pavilions at dusk" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        </div>
      </section>
    </>
  );
}
