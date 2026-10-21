import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Booking Terms",
  description: "Booking terms, payment schedule, check-in times, amenities and villa rules at Bingin Retreat, Bali.",
};

const schedule = [
  { pct: "20%", when: "Within 7 days of invoice", note: "Deposit to secure your dates" },
  { pct: "30%", when: "Between the two dates", note: "Second deposit" },
  { pct: "50%", when: "3 months before check-in", note: "Final payment" },
];

const amenities = [
  ["Inclusions", "Tax & service, Wi-Fi, daily housekeeping, linen every 3 days, butler service"],
  ["Two kitchens", "One open guest kitchen, one for a professional chef"],
  ["Long bar", "Stools for a cold Bintang at night or coffee in the morning"],
  ["Three lounges", "Deep wrap-around sofas and day-beds"],
  ["Master teak table", "Seats all 24 guests"],
  ["Spa room", "Two tables and en-suite; converts into a bedroom for your teacher"],
  ["Marketing help", "High-resolution photos on request"],
];

const rules = [
  "Leave the property as you found it.",
  "Announce all visitors in advance, including children.",
  "Maximum 25 people including children.",
  "Smoking outside only — never in the rooms.",
  "No pets, sorry.",
  "Use the outdoor sofas when wet from the pool.",
  "Damage, losses and special cleaning will be charged.",
];

export default function BookingTermsPage() {
  return (
    <>
      {/* Hero doubles as the payment timeline */}
      <section className="bg-blush">
        <div className="mx-auto max-w-site px-4 py-12 sm:px-6 lg:px-10 md:py-14">
          <div className="grid gap-4 md:grid-cols-[1fr_1fr] md:items-end">
            <h1 className="text-5xl font-bold sm:text-6xl">Booking Terms</h1>
            <p className="text-lg text-ink md:text-right">We hold your dates for up to 2 weeks while we talk.</p>
          </div>
          <ol className="relative mt-10 grid gap-3 md:grid-cols-3 md:gap-0">
            <span aria-hidden className="absolute left-0 right-0 top-7 hidden h-px bg-ink/30 md:block" />
            {schedule.map((s, i) => (
              <li key={s.pct} className="relative flex gap-4 md:block md:pr-8">
                <span className="relative z-10 grid size-14 shrink-0 place-items-center rounded-full bg-ink font-accent text-lg text-white">
                  {i + 1}
                </span>
                <div className="md:mt-4">
                  <p className="font-accent text-4xl text-ink">{s.pct}</p>
                  <p className="font-display font-bold text-ink">{s.when}</p>
                  <p className="text-sm text-ink/70">{s.note}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-sm text-ink/80">All payments are non-refundable and non-transferable. Missed payments allow us to cancel the booking.</p>
        </div>
      </section>

      {/* Key terms — grid with a photo cell so no space is empty */}
      <section className="relative py-14 md:py-16">
        <div className="mx-auto grid max-w-site gap-1.5 px-4 sm:grid-cols-2 sm:px-6 lg:px-10 lg:grid-cols-3">
          {[
            ["Payment", "Bank transfer only. Transfer fees are the guest's responsibility."],
            ["Check-in & out", "Check-in 3PM – 11PM. Check-out by 11AM."],
            ["Cancellation", "In writing only. Deposits and payments are non-refundable."],
            ["Catering", "Our chef or catering service is required for all retreat guests."],
            ["Event contract", "The retreat host signs the events contract before confirmation."],
          ].map(([t, d]) => (
            <div key={t} className="bg-cream p-6">
              <h2 className="text-xl font-bold">{t}</h2>
              <p className="mt-2 text-[15px]">{d}</p>
            </div>
          ))}
          <div className="relative min-h-44">
            <Image src="/images/pool-aerial-2.webp" alt="Pool from above" fill sizes="(min-width: 1024px) 33vw, 50vw" className="object-cover" />
          </div>
        </div>
      </section>

      {/* Villa rules — numbered two-column list */}
      <section className="relative py-14 md:py-16">
        <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-10">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 className="text-3xl font-bold md:text-4xl">Villa rules</h2>
            <p className="font-display font-semibold text-ink">This house is our home — please treat it with respect.</p>
          </div>
          <ol className="mt-8 grid gap-x-10 sm:grid-cols-2">
            {rules.map((r, i) => (
              <li key={r} className="flex items-baseline gap-4 border-t border-blush py-3.5">
                <span className="font-accent text-sm text-blush-deep">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-ink">{r}</span>
              </li>
            ))}
            <li className="flex items-baseline gap-4 border-t border-blush py-3.5">
              <span className="font-accent text-sm text-blush-deep">08</span>
              <span className="text-ink">We may refuse any check-in that doesn&apos;t follow this policy.</span>
            </li>
          </ol>
        </div>
      </section>
      {/* Amenities — last section, in the footer's dark tone */}
      <section className="page-end bleed bg-night [--a:34rem] [--b:53rem]">
          <div className="bleed-img-l relative min-h-[280px]">
            <Image src="/images/lounge-sofa.webp" alt="Lounge with day-beds" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
          </div>
          <div className="bleed-text-r py-12 lg:py-14">
            <h2 className="text-3xl font-bold text-white md:text-4xl">All rooms include…</h2>
            <dl className="mt-6 divide-y divide-white/10">
              {amenities.map(([t, d]) => (
                <div key={t} className="grid gap-1 py-3 sm:grid-cols-[11rem_1fr] sm:gap-6">
                  <dt className="font-display font-bold text-blush">{t}</dt>
                  <dd className="text-[15px] text-white/75">{d}</dd>
                </div>
              ))}
            </dl>
          </div>
      </section>
    </>
  );
}
