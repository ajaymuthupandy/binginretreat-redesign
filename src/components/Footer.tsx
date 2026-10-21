"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/lib/site";
import EnquiryForm from "./EnquiryForm";
import { Facebook, Instagram, Mail, Pin } from "./Icons";

export default function Footer() {
  const pathname = usePathname();

  return (
    <footer className="bg-night text-white/75">
      {/* Enquiry and footer are one dark block: same colour, type and container edges */}
      {pathname === "/" && (
        <div id="enquire" className="page-end mx-auto grid max-w-site gap-10 px-4 pb-12 pt-14 sm:px-6 lg:px-10 lg:grid-cols-[5fr_7fr] lg:gap-14 lg:pt-16">
          <div className="flex flex-col">
            <h2 className="text-4xl font-bold text-white md:text-5xl">Bring your retreat to life !</h2>
            <p className="mt-4 text-white/65">Tell us about your group and dates — we reply within 24 hours.</p>
            <div className="mt-6 space-y-3 text-[15px]">
              <a href={site.mapUrl} target="_blank" rel="noreferrer" className="flex gap-3 hover:text-white">
                <Pin className="mt-0.5 size-5 shrink-0 text-blush" />
                {site.address}
              </a>
              <a href={`mailto:${site.email}`} className="flex items-center gap-3 hover:text-white">
                <Mail className="size-5 shrink-0 text-blush" />
                {site.email}
              </a>
            </div>
            <div className="relative mt-8 min-h-52 flex-1">
              <Image src="/images/lounge-sofa.webp" alt="Lounge pavilion by the pool" fill sizes="(min-width: 1024px) 38vw, 100vw" className="object-cover" />
            </div>
          </div>
          <div className="border-white/10 lg:border-l lg:pl-14">
            <h3 className="mb-6 text-2xl font-bold text-white">Ask for vacancy</h3>
            <EnquiryForm tone="dark" />
          </div>
        </div>
      )}

      {/* Single-line footer with the site's contact details (the header carries the menu) */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-site flex-col gap-5 px-4 py-6 sm:px-6 lg:px-10 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
          <Link href="/" className="flex shrink-0 items-center gap-3">
            <Image src="/images/logo.png" alt="Bingin Retreat" width={52} height={52} className="size-11 lg:size-[52px]" />
            <span className="font-display text-[15px] font-semibold uppercase tracking-[0.2em] text-white">Bingin Retreat</span>
          </Link>

          <a href={site.mapUrl} target="_blank" rel="noreferrer" className="flex items-center gap-2.5 font-display text-[15px] transition-colors hover:text-blush">
            <Pin className="size-5 shrink-0 text-blush" />
            Jl. Pantai Bingin, Pecatu, Kuta Selatan, Bali 80364
          </a>

          <a href={`mailto:${site.email}`} className="flex items-center gap-2.5 font-display text-[15px] transition-colors hover:text-blush">
            <Mail className="size-5 shrink-0 text-blush" />
            {site.email}
          </a>

          <div className="flex items-center gap-2">
            <a href={site.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="grid size-10 place-items-center bg-white/10 transition-colors hover:bg-blush hover:text-ink">
              <Instagram className="size-[18px]" />
            </a>
            <a href={site.facebook} target="_blank" rel="noreferrer" aria-label="Facebook" className="grid size-10 place-items-center bg-white/10 transition-colors hover:bg-blush hover:text-ink">
              <Facebook className="size-[18px]" />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <p className="mx-auto max-w-site px-4 py-3 text-xs text-white/45 sm:px-6 lg:px-10">© Bingin Retreat · Private retreat villa in Bingin, Bali, Indonesia</p>
      </div>
    </footer>
  );
}
