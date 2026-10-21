import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MarginLeaves } from "@/components/Botanical";

export const metadata: Metadata = {
  title: "Chef or Catering Menu",
  description: "In-villa chef or catering for your Bali retreat. Custom vegetarian, vegan and dietary menus — breakfast, lunch, dinner and dessert.",
};

const menu = [
  {
    course: "Breakfast",
    price: "90K – 145K",
    items: [
      ["Fresh juice, coffee & tea", ""],
      ["Bakery board", "Brioche toasts, croissants, chocolate pastries, artisanal jams"],
      ["Fluffy vegan pancakes", ""],
      ["Eggs station", ""],
    ],
  },
  {
    course: "Lunch",
    price: "145K – 200K",
    items: [
      ["Young mango salad", "Cucumber, pickled radish, citrus vinaigrette"],
      ["Lawar salad", "Spiced coconut, long beans, jackfruit"],
      ["Balinese chickpea curry", "Coconut curry, turmeric rice"],
    ],
  },
  {
    course: "Dinner",
    price: "145K – 200K",
    items: [
      ["Quinoa salad", "Avocado, grilled corn, lime vinaigrette"],
      ["Vietnamese spring rolls", "Sesame tofu, mint, coriander"],
      ["Honey mustard chicken", "Sesame, soy, chili flakes"],
    ],
  },
  {
    course: "Dessert",
    price: "+60K",
    items: [
      ["Chocolate mousse", "Raw chocolate, whipped coconut cream"],
      ["Kaffir lime panna cotta", "Compressed strawberries, almond croquant"],
    ],
  },
];

export default function ChefPage() {
  return (
    <>
      {/* Hero — copy + stacked food photos */}
      <section className="bleed bg-cream">
          <div className="bleed-text-l flex flex-col justify-center py-12 lg:py-16">
            <h1 className="text-5xl font-bold sm:text-6xl">Chef or Catering Menu</h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed">
              Local dishes meet healthy food. Custom vegetarian, vegan or diet-specific breakfast, lunch and dinner — served on site.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {["A home away from home", "In-home meals", "Vegan & vegetarian"].map((c) => (
                <span key={c} className="bg-white px-3 py-1.5 text-sm text-ink">
                  {c}
                </span>
              ))}
            </div>
            <Link href="/contact" className="btn btn-dark mt-8 self-start">
              Inquire now
            </Link>
          </div>
          <div className="bleed-img-r grid min-h-[380px] grid-cols-[1.3fr_1fr] gap-1.5">
            <div className="relative">
              <Image src="/images/food-spread.webp" alt="Healthy Balinese dishes" fill preload sizes="(min-width: 1024px) 28vw, 56vw" className="object-cover" />
            </div>
            <div className="grid gap-1.5">
              <div className="relative">
                <Image src="/images/living-room.webp" alt="Living pavilion" fill sizes="(min-width: 1024px) 22vw, 44vw" className="object-cover" />
              </div>
              <div className="relative">
                <Image src="/images/dining.webp" alt="Dining pavilion" fill sizes="(min-width: 1024px) 22vw, 44vw" className="object-cover" />
              </div>
            </div>
          </div>
      </section>

      {/* Menu board */}
      <section className="relative py-14 md:py-16">
        <MarginLeaves side="right" align="top" />
        <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-10">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 className="text-3xl font-bold md:text-4xl">Examples from our menu</h2>
            <p className="text-sm">Prices per person · K = thousand IDR</p>
          </div>
          <div className="mt-8 grid gap-px bg-blush sm:grid-cols-2 lg:grid-cols-4">
            {menu.map((m) => (
              <div key={m.course} className="bg-white p-6">
                <div className="flex items-baseline justify-between gap-3 border-b-2 border-ink pb-3">
                  <h3 className="text-xl font-bold">{m.course}</h3>
                  <span className="font-accent text-ink">{m.price}</span>
                </div>
                <ul className="mt-4 space-y-3">
                  {m.items.map(([n, d]) => (
                    <li key={n}>
                      <p className="font-display font-semibold text-ink">{n}</p>
                      {d && <p className="text-sm">{d}</p>}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Practical notes + photos — last section, in the footer's dark tone */}
      <section className="page-end flex flex-col bg-night text-white/75">
        <div className="mx-auto grid w-full max-w-site flex-1 items-stretch gap-10 px-4 py-14 sm:px-6 lg:px-10 md:py-16 lg:grid-cols-[1fr_1.2fr]">
          <div className="flex flex-col justify-center">
            <h2 className="text-3xl font-bold text-white md:text-4xl">Shared at one long table</h2>
            <dl className="mt-6 grid grid-cols-2 gap-1.5">
              {[
                ["Breakfast", "90K – 145K"],
                ["Lunch", "145K – 200K"],
                ["Dinner", "145K – 200K"],
                ["Dessert", "+60K"],
              ].map(([c, p]) => (
                <div key={c} className="bg-white/[0.06] px-5 py-4">
                  <dt className="text-sm text-white/60">{c}</dt>
                  <dd className="mt-1 font-display text-2xl font-light text-blush">{p}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-2 text-xs text-white/50">IDR per person · K = thousand</p>
            <ul className="mt-6 space-y-4">
              <li className="border-l-2 border-blush pl-4">A suggested menu is sent on confirmation and adapted to your group&apos;s needs.</li>
              <li className="border-l-2 border-blush pl-4">Bringing your own chef? A daily fee applies for kitchen use and staff help.</li>
            </ul>
            <Link href="/contact" className="btn mt-8 self-start">
              Inquire now
            </Link>
          </div>
          <div className="grid min-h-[420px] grid-cols-2 grid-rows-2 gap-1.5">
            {[
              ["group-dinner", "Group dinner"],
              ["bar-kitchen", "Guest kitchen and bar"],
              ["lounge-corner", "Lounge"],
              ["offering-flowers", "Flower offering"],
            ].map(([f, a]) => (
              <div key={f} className="relative min-h-40">
                <Image src={`/images/${f}.webp`} alt={a} fill sizes="(min-width: 1024px) 27vw, 50vw" className="object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
