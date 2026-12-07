import Image from "next/image";
import Link from "next/link";
import { Home, LayoutGrid } from "lucide-react";

export const metadata = { title: "Page not found | Al-Tawheed Foundation" };

const WAVE = "M0 20C200 90 420 130 660 120C860 112 980 80 1160 90C1290 96 1370 50 1440 20";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[calc(100svh-110px)] items-center overflow-hidden bg-linear-to-b from-cream-100 via-cream-50 to-cream-100">
      <div className="pattern-geo pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-6 px-4 pb-24 pt-8 sm:px-6 sm:pb-32 lg:grid-cols-2 lg:gap-10">
        {/* Artwork: on top on phones, right side on lg */}
        <div className="relative mx-auto aspect-[1284/1225] w-full max-w-72 animate-hero-in sm:max-w-sm lg:order-2 lg:max-w-lg">
          <Image
            src="/images/not-found-art.webp"
            alt=""
            fill
            priority
            sizes="(max-width: 640px) 288px, (max-width: 1024px) 384px, 512px"
            className="object-contain drop-shadow-xl"
          />
        </div>

        <div className="text-center lg:order-1">
          <div className="relative mx-auto w-fit animate-hero-in pt-14 [animation-delay:120ms] sm:pt-20">
            {/* Gold dome outline above the number */}
            <svg viewBox="0 0 320 130" className="absolute inset-x-0 top-0 mx-auto w-full text-gold-500" aria-hidden="true">
              <path
                d="M6 124C0 96 24 82 62 86C58 54 96 48 118 38C138 30 152 20 160 4C168 20 182 30 202 38C224 48 262 54 258 86C296 82 320 96 314 124"
                fill="none"
                stroke="currentColor"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </svg>
            <p className="relative px-4 font-serif text-[7rem] font-extrabold leading-none tracking-tight text-navy-900 sm:text-[10rem]">404</p>
          </div>

          <h1 className="mt-1 animate-hero-in font-serif text-3xl font-extrabold tracking-tight text-navy-900 [animation-delay:220ms] sm:text-5xl">
            Page <span className="text-gold-gradient">Not Found</span>
          </h1>

          <div className="mx-auto mt-4 flex max-w-56 animate-hero-in items-center gap-2 [animation-delay:300ms]" aria-hidden="true">
            <span className="h-px flex-1 bg-linear-to-r from-transparent to-gold-500" />
            <span className="size-2.5 rotate-45 bg-gold-500" />
            <span className="h-px flex-1 bg-linear-to-l from-transparent to-gold-500" />
          </div>

          <p className="mx-auto mt-4 max-w-md animate-hero-in text-base leading-relaxed text-navy-900 [animation-delay:380ms] sm:text-lg">
            The page you are looking for does not exist or has been moved.
          </p>

          <div className="mt-7 grid animate-hero-in gap-3 [animation-delay:460ms] sm:flex sm:justify-center">
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-3 rounded-full bg-navy-900 px-9 py-4 font-bold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-navy-800 hover:shadow-gold"
            >
              <Home className="size-5 text-gold-400" aria-hidden="true" /> Back to Home
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center justify-center gap-3 rounded-full border-2 border-gold-500 bg-white/85 px-9 py-3.5 font-bold text-navy-900 transition hover:-translate-y-0.5 hover:bg-gold-500 hover:text-navy-950"
            >
              <LayoutGrid className="size-5" aria-hidden="true" /> Explore Services
            </Link>
          </div>
        </div>
      </div>

      <svg viewBox="0 0 1440 150" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 -bottom-px h-16 w-full sm:h-28" aria-hidden="true">
        <path d={`${WAVE}V150H0Z`} fill="var(--color-navy-900)" />
        <path d={WAVE} fill="none" stroke="var(--color-gold-400)" strokeWidth="9" vectorEffect="non-scaling-stroke" />
      </svg>
    </section>
  );
}
