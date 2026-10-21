import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;
const base = { fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round" } as const;

export const Check = (p: P) => (
  <svg viewBox="0 0 24 24" aria-hidden {...p}>
    <circle cx="12" cy="12" r="11" fill="currentColor" />
    <path d="m7.5 12.3 3 3 6-6.3" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const Cross = (p: P) => (
  <svg viewBox="0 0 24 24" aria-hidden {...base} {...p}>
    <circle cx="12" cy="12" r="10.5" />
    <path d="m8.5 8.5 7 7m0-7-7 7" />
  </svg>
);

export const Pin = (p: P) => (
  <svg viewBox="0 0 24 24" aria-hidden {...base} {...p}>
    <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </svg>
);

export const Mail = (p: P) => (
  <svg viewBox="0 0 24 24" aria-hidden {...base} {...p}>
    <rect x="3" y="5" width="18" height="14" rx="1.5" />
    <path d="m3.5 6 8.5 7 8.5-7" />
  </svg>
);

export const Instagram = (p: P) => (
  <svg viewBox="0 0 24 24" aria-hidden {...base} {...p}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
  </svg>
);

export const Facebook = (p: P) => (
  <svg viewBox="0 0 24 24" aria-hidden fill="currentColor" {...p}>
    <path d="M13.5 21v-7.5H16l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4A21 21 0 0 0 14.3 4c-2.3 0-3.9 1.4-3.9 4v2.5H8v3h2.4V21h3.1Z" />
  </svg>
);

export const Menu = (p: P) => (
  <svg viewBox="0 0 24 24" aria-hidden {...base} {...p}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
);

export const Close = (p: P) => (
  <svg viewBox="0 0 24 24" aria-hidden {...base} {...p}>
    <path d="m6 6 12 12M18 6 6 18" />
  </svg>
);

export const Chevron = (p: P) => (
  <svg viewBox="0 0 24 24" aria-hidden {...base} {...p}>
    <path d="m6 9 6 6 6-6" />
  </svg>
);

export const Arrow = (p: P) => (
  <svg viewBox="0 0 24 24" aria-hidden {...base} {...p}>
    <path d="M5 12h14m-5-5 5 5-5 5" />
  </svg>
);

export const Bed = (p: P) => (
  <svg viewBox="0 0 24 24" aria-hidden {...base} strokeWidth={1.3} {...p}>
    <path d="M3 18V8m0 6h18v4M21 14v-2.5A2.5 2.5 0 0 0 18.5 9H11v5" />
    <rect x="5" y="10" width="4" height="3" rx="1" />
  </svg>
);

export const Lotus = (p: P) => (
  <svg viewBox="0 0 24 24" aria-hidden {...base} strokeWidth={1.3} {...p}>
    <path d="M12 19c-2.5-1.6-3.5-4-3.5-6.5S10 7 12 5c2 2 3.5 5 3.5 7.5S14.5 17.4 12 19Z" />
    <path d="M12 19c-3.4.3-6.7-1.3-8-5 2.2-.8 4.2-.6 5.6.2M12 19c3.4.3 6.7-1.3 8-5-2.2-.8-4.2-.6-5.6.2" />
    <path d="M12 19c-4 1-7.5-.2-9.5-2M12 19c4 1 7.5-.2 9.5-2" />
  </svg>
);

export const Utensils = (p: P) => (
  <svg viewBox="0 0 24 24" aria-hidden {...base} strokeWidth={1.3} {...p}>
    <path d="M6 3v5a2 2 0 0 0 4 0V3M8 3v18M17 21V3c-2 1.2-3 3.5-3 6.5V13h3" />
  </svg>
);

export const Star =(p: P) => (
  <svg viewBox="0 0 24 24" aria-hidden fill="currentColor" {...p}>
    <path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z" />
  </svg>
);
