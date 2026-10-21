"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Arrow } from "./Icons";

const spaces = [
  {
    name: "Living Room",
    img: "/images/living-room.webp",
    text: "Three open lounging areas with built-in sofas overlooking the pool and gardens.",
    href: "/the-property",
  },
  {
    name: "Yoga Shala",
    img: "/images/shala-mats.webp",
    text: "A 70 m² open-air pavilion with garden and pool views. Mats, blocks, bolsters, straps and sound system included.",
    href: "/the-property/yoga-retreat-bali",
  },
  {
    name: "12 Bedrooms",
    img: "/images/bedroom-king.webp",
    text: "6 air-conditioned bungalows around the pool. Twin beds that join into kings. No TV, no phone — just rest.",
    href: "/the-property/private-bungalow-bingin-bali",
  },
  {
    name: "Garden & Pool",
    img: "/images/pool-night.webp",
    text: "A flower-shaped, natural-stone pool with shallow petals for kids and a deep heart for swimming.",
    href: "/the-property",
  },
  {
    name: "Spa",
    img: "/images/spa-flowers.webp",
    text: "A dedicated spa room with private rain-shower bathroom for in-villa massages and treatments.",
    href: "/spa-bingin",
  },
  {
    name: "Dining Room",
    img: "/images/dining.webp",
    text: "A teak table for 24 under rattan lanterns, a guest kitchen with bar, and a separate chef's kitchen.",
    href: "/services/chef-or-catering-menu",
  },
];

export default function SpacesShowcase() {
  const [active, setActive] = useState(0);
  const s = spaces[active];

  return (
    <div className="bleed bg-ink [--a:36rem] [--b:51rem]">
      <div className="bleed-text-l flex flex-col justify-between py-10 text-white lg:py-12">
        <h2 className="text-3xl font-bold text-white md:text-4xl">Every space, made for gathering</h2>
        <ul className="mt-8 divide-y divide-white/10 border-y border-white/10" role="tablist" aria-label="Villa spaces">
          {spaces.map((sp, i) => (
            <li key={sp.name}>
              <button
                type="button"
                role="tab"
                aria-selected={i === active}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                className={`flex w-full items-center justify-between py-3.5 text-left font-display text-xl transition-colors md:text-2xl ${i === active ? "text-blush" : "text-white/55 hover:text-white"}`}
              >
                <span className="flex items-baseline gap-4">
                  <span className="font-accent text-sm text-white/35">0{i + 1}</span>
                  {sp.name}
                </span>
                <Arrow className={`size-5 transition-all ${i === active ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0"}`} />
              </button>
            </li>
          ))}
        </ul>
        <div className="mt-8 min-h-24">
          <p className="max-w-md text-white/75">{s.text}</p>
          <Link href={s.href} className="mt-4 inline-flex items-center gap-2 font-display font-semibold text-blush hover:text-white">
            Discover <Arrow className="size-4" />
          </Link>
        </div>
      </div>
      <div className="bleed-img-r relative min-h-[260px] overflow-hidden max-lg:row-start-1 sm:min-h-[460px]">
        {spaces.map((sp, i) => (
          <Image
            key={sp.img}
            src={sp.img}
            alt={sp.name}
            fill
            sizes="(min-width: 1024px) 58vw, 100vw"
            className={`object-cover transition-all duration-700 ${i === active ? "scale-100 opacity-100" : "scale-105 opacity-0"}`}
          />
        ))}
      </div>
    </div>
  );
}
