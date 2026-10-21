import Image from "next/image";
import Link from "next/link";

export default function NotFound() {
  return (
    <section className="bleed bg-cream">
      <div className="bleed-text-l flex flex-col justify-center py-14">
        <h1 className="text-5xl font-bold">Lost in the sand</h1>
        <p className="mt-3">This page has drifted away.</p>
        <Link href="/" className="btn btn-dark mt-6 self-start">
          Back home
        </Link>
      </div>
      <div className="bleed-img-r relative min-h-72 lg:min-h-[60svh]">
        <Image src="/images/bali-sand.webp" alt="Bali written in the sand" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
      </div>
    </section>
  );
}
