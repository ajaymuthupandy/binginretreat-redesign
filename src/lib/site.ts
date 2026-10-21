export const site = {
  name: "Bingin Retreat",
  url: "https://www.binginretreat.com",
  email: "info@binginretreat.com",
  address: "Jl. Pantai Bingin, Pecatu, Kec. Kuta Sel., Kabupaten Badung, Bali 80364, Indonesia",
  addressShort: "Jl. Pantai Bingin, Pecatu, Bali",
  instagram: "https://www.instagram.com/bingin_retreat/",
  facebook: "https://www.facebook.com/emileretreatestate",
  mapUrl: "https://maps.google.com/?q=Bingin+Retreat+Jl.+Pantai+Bingin+Pecatu+Bali",
};

export type NavItem = { label: string; href: string; children?: { label: string; href: string }[] };

export const nav: NavItem[] = [
  { label: "Welcome", href: "/" },
  {
    label: "The Property",
    href: "/the-property",
    children: [
      { label: "The villa", href: "/the-property" },
      { label: "Bungalows", href: "/the-property/private-bungalow-bingin-bali" },
      { label: "Yoga Shala", href: "/the-property/yoga-retreat-bali" },
    ],
  },
  {
    label: "Services",
    href: "/services/chef-or-catering-menu",
    children: [
      { label: "Chef or Catering menu", href: "/services/chef-or-catering-menu" },
      { label: "Spa", href: "/spa-bingin" },
      { label: "Surf retreat", href: "/surf-retreat-bali" },
    ],
  },
  { label: "Activities", href: "/activities-bingin-bali" },
  { label: "Booking Terms", href: "/booking-terms" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export const included = [
  "Daily housekeeping",
  "Butler service & villa management",
  "Fresh linen & towels every 3 days",
  "Welcome drink on arrival",
  "Private pool",
  "Yoga shala",
  "Bluetooth sound speaker",
  "White board",
  "Guests kitchen",
  "Free WiFi",
  "In-room safety box",
  "Coffee, tea & drinking water",
];

export const exclusions = [
  "Catering menu or buffet",
  "In-house spa treatments",
  "Baby cot & high chair",
  "Airport transfers",
  "Minivan, car or scooter rentals",
  "Surf lessons",
  "Welcome mandala flower",
  "Excursions",
];

export const reviews = [
  {
    name: "Julia Williams",
    date: "May 2023",
    text: "Stayed here for a week long retreat with a group of 13 women. Had the most amazing time! The common areas are spectacular, especially the pool!",
  },
  {
    name: "Scarlett",
    date: "May 2024",
    text: "A dreamy place, loved every minute. There was a yoga shala where mats and props were provided which I loved. Very close to Bingin beach.",
  },
  {
    name: "Craig Goddard",
    date: "July 2024",
    text: "We completed our Chrysalis retreat here and couldn't be more grateful. The team took beautiful care of us from the moment we arrived.",
  },
  {
    name: "Danielle De Barbarac",
    date: "September 2024",
    text: "Such a beautiful place. So peaceful and relaxing. Especially the coffee service in the morning and the great yoga place.",
  },
];
