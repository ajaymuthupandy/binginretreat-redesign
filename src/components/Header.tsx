"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav } from "@/lib/site";
import { Chevron, Close, Menu } from "./Icons";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false); // mobile drawer
  const [dropdown, setDropdown] = useState<string | null>(null); // desktop submenu
  const navRef = useRef<HTMLElement>(null);

  // Close every menu whenever the route changes
  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setDropdown(null);
    setOpen(false);
  }

  // Close the submenu on outside click / tap and on Escape
  useEffect(() => {
    if (!dropdown) return;
    const onDown = (e: PointerEvent) => {
      if (!navRef.current?.contains(e.target as Node)) setDropdown(null);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setDropdown(null);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [dropdown]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const navText = "font-display text-[17px] font-medium tracking-wide transition-colors hover:text-blush-deep";

  return (
    // Header scrolls away with the page so it never sits on top of content
    <header className="relative z-40 border-b border-blush/70 bg-white">
      <div className="mx-auto flex h-16 max-w-site items-center justify-between gap-6 px-4 sm:px-6 lg:px-10 lg:h-[76px]">
        <Link href="/" className="flex shrink-0 items-center gap-3">
          <Image src="/images/logo.png" alt="Bingin Retreat" width={52} height={52} className="size-11 lg:size-[52px]" preload />
          <span className="font-display text-[15px] font-semibold uppercase tracking-[0.2em] text-ink max-sm:hidden">Bingin Retreat</span>
        </Link>

        <nav ref={navRef} aria-label="Main" className="hidden items-center xl:flex">
          {nav.map((item) =>
            item.children ? (
              <div
                key={item.label}
                className="relative"
                // Hover only for a real mouse; touch devices toggle on tap instead
                onPointerEnter={(e) => e.pointerType === "mouse" && setDropdown(item.label)}
                onPointerLeave={(e) => e.pointerType === "mouse" && setDropdown(null)}
              >
                <div className="flex items-center">
                  {/* The label is a real link to the section's main page */}
                  <Link
                    href={item.href}
                    onClick={() => setDropdown(null)}
                    className={`py-6 pl-3 ${navText} ${item.children.some((c) => isActive(c.href)) || dropdown === item.label ? "text-blush-deep" : "text-ink"}`}
                  >
                    {item.label}
                  </Link>
                  {/* The arrow opens the submenu (touch / keyboard); a mouse also opens it on hover */}
                  <button
                    type="button"
                    aria-label={`${item.label} submenu`}
                    aria-expanded={dropdown === item.label}
                    aria-haspopup="true"
                    onClick={(e) => {
                      // A mouse has already opened it on hover, so a click keeps it open; touch toggles
                      const mouse = (e.nativeEvent as PointerEvent).pointerType === "mouse";
                      setDropdown((d) => (mouse ? item.label : d === item.label ? null : item.label));
                    }}
                    className="grid h-10 w-8 place-items-center pr-2 text-ink transition-colors hover:text-blush-deep"
                  >
                    <Chevron className={`size-4 transition-transform ${dropdown === item.label ? "rotate-180" : ""}`} />
                  </button>
                </div>
                <div
                  className={`absolute left-0 top-full min-w-60 border-t-2 border-blush bg-white py-2 shadow-xl transition-all duration-200 ${dropdown === item.label ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"}`}
                >
                  {item.children.map((c) => (
                    <Link
                      key={c.href + c.label}
                      href={c.href}
                      onClick={() => setDropdown(null)}
                      className={`block px-5 py-2.5 ${navText} ${isActive(c.href) && c.href !== "/the-property" ? "text-blush-deep" : "text-ink"} hover:bg-cream`}
                    >
                      {c.label}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link key={item.label} href={item.href} className={`px-3 py-6 ${navText} ${isActive(item.href) ? "text-blush-deep" : "text-ink"}`}>
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/contact" className="btn max-sm:hidden">
            Ask for vacancy
          </Link>
          <button
            type="button"
            className="grid size-11 place-items-center text-ink xl:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <Close className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-50 overflow-y-auto bg-cream transition-all duration-300 xl:hidden ${open ? "visible opacity-100" : "invisible opacity-0"}`}
      >
        <div className="flex h-16 items-center justify-between border-b border-blush px-4 sm:px-6 lg:px-10">
          <Link href="/" onClick={() => setOpen(false)} className="flex items-center gap-3">
            <Image src="/images/logo.png" alt="Bingin Retreat" width={44} height={44} className="size-11" />
            <span className="font-display text-[15px] font-semibold uppercase tracking-[0.2em] text-ink">Bingin Retreat</span>
          </Link>
          <button type="button" aria-label="Close menu" onClick={() => setOpen(false)} className="grid size-11 place-items-center text-ink">
            <Close className="size-6" />
          </button>
        </div>
        <nav aria-label="Mobile" className="px-6 py-4">
          {nav.map((item) => (
            <div key={item.label} className="border-b border-blush">
              <Link href={item.href} onClick={() => setOpen(false)} className="block py-4 font-display text-2xl font-semibold text-ink">
                {item.label}
              </Link>
              {item.children && (
                <div className="-mt-1 flex flex-wrap gap-2 pb-4">
                  {item.children.map((c) => (
                    <Link key={c.label} href={c.href} onClick={() => setOpen(false)} className="bg-white px-3 py-1.5 font-display text-[15px] text-ink">
                      {c.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          <Link href="/contact" onClick={() => setOpen(false)} className="btn btn-dark mt-6 w-full justify-center">
            Ask for vacancy
          </Link>
        </nav>
      </div>
    </header>
  );
}
