import Image from "next/image";
import Link from "next/link";
import { BookOpen, ChevronRight, HandHeart, HeartPulse, Leaf, Users } from "lucide-react";

const features = [
  { icon: HeartPulse, label: "Health Support" },
  { icon: BookOpen, label: "Quality Education" },
  { icon: Users, label: "Human Welfare" },
  { icon: HandHeart, label: "Community Care" },
];

/* Gold lines with a small leaf between them */
function LeafDivider() {
  return (
    <div className="mx-auto mt-3 flex w-40 items-center gap-2 text-gold-500" aria-hidden="true">
      <span className="h-px flex-1 bg-linear-to-r from-transparent to-gold-500" />
      <Leaf className="size-5" strokeWidth={1.6} />
      <span className="h-px flex-1 bg-linear-to-l from-transparent to-gold-500" />
    </div>
  );
}

/** About page banner: photo collage on the left, books and graduation cap on the right, gold wave along the bottom. */
export default function AboutHero() {
  return (
    <section className="relative overflow-hidden bg-linear-to-b from-cream-100 via-cream-50 to-cream-100">
      <div className="pattern-geo pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />

      {/* Side pictures (lg+) */}
      <div className="absolute inset-y-0 left-0 hidden w-[27%] animate-hero-in [mask-image:linear-gradient(to_right,black_72%,transparent)] lg:block xl:w-[31%]">
        <Image
          src="/images/about-collage.webp"
          alt="Healthcare, education and family welfare"
          fill
          priority
          sizes="31vw"
          className="object-cover object-left"
        />
      </div>
      <div className="absolute inset-y-0 right-0 hidden w-[27%] animate-hero-in [animation-delay:150ms] [mask-image:linear-gradient(to_left,black_65%,transparent)] lg:block xl:w-[30%]">
        <Image
          src="/images/education-books.webp"
          alt="A graduation cap on a stack of books with a diploma and a globe"
          fill
          priority
          sizes="30vw"
          className="object-cover object-[48%_bottom]"
        />
      </div>

      {/* Phones/tablets: photo on top, fading into the background */}
      <div className="relative aspect-4/3 w-full [mask-image:linear-gradient(to_bottom,black_62%,transparent)] sm:aspect-[2/1] lg:hidden">
        <Image
          src="/images/education-books.webp"
          alt="A graduation cap on a stack of books with a diploma and a globe"
          fill
          priority
          sizes="100vw"
          className="animate-hero-zoom object-cover object-[50%_20%] sm:object-[50%_8%]"
        />
      </div>

      {/* Content */}
      <div className="relative mx-auto -mt-14 max-w-xl px-4 pb-4 text-center sm:-mt-20 lg:mt-0 lg:pb-24 lg:max-w-[34rem] lg:px-0 lg:pt-10">
        <nav aria-label="Breadcrumb" className="flex animate-hero-in justify-center">
          <ol className="flex items-center gap-2 rounded-full border border-gold-500/40 bg-white/80 px-5 py-1.5 text-sm font-semibold shadow-soft backdrop-blur">
            <li>
              <Link href="/" className="text-navy-900/70 transition-colors hover:text-gold-700">
                Home
              </Link>
            </li>
            <li className="flex items-center gap-2">
              <ChevronRight className="size-3.5 text-gold-600" aria-hidden="true" />
              <span aria-current="page" className="text-navy-900">
                About
              </span>
            </li>
          </ol>
        </nav>

        <h1 className="mt-4 animate-hero-in font-serif text-[2.1rem] font-extrabold leading-tight tracking-tight text-navy-900 [animation-delay:120ms] sm:text-5xl xl:text-6xl">
          About <span className="text-gold-gradient">Al-Tawheed</span>
        </h1>
        <div className="animate-hero-in [animation-delay:220ms]">
          <LeafDivider />
        </div>
        <p className="mx-auto mt-3 max-w-lg animate-hero-in text-[15px] leading-relaxed text-navy-900/85 [animation-delay:300ms] sm:text-lg">
          A foundation for health, education and human welfare, serving Hyderabad with care and integrity.
        </p>

        <ul className="mt-5 grid animate-hero-in grid-cols-2 gap-2.5 [animation-delay:420ms] sm:mt-6 sm:grid-cols-4 sm:gap-3">
          {features.map(({ icon: Icon, label }) => (
            <li
              key={label}
              className="group flex items-center gap-2.5 rounded-xl border border-gold-500/30 bg-white/80 p-2.5 text-left shadow-soft sm:flex-col sm:gap-2 sm:px-2 sm:py-3.5 sm:text-center backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-gold-500/70 hover:bg-white hover:shadow-gold"
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-gold-500/15 text-gold-600 sm:size-auto sm:bg-transparent">
                <Icon className="size-5 transition-transform duration-300 group-hover:scale-110 sm:size-9" strokeWidth={1.6} aria-hidden="true" />
              </span>
              <span className="text-[13px] font-bold leading-tight text-balance text-navy-900 sm:text-sm">{label}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Phones/tablets: same collage as desktop. Slightly wider than the screen to trim its empty
          right side; the gold wave sits on its bottom edge so no hard edge shows. */}
      <div className="relative mx-auto max-w-xl overflow-hidden pb-1 lg:hidden">
        <div className="reveal relative aspect-[1431/1099] w-[108%] [mask-image:linear-gradient(to_bottom,transparent,black_10%)]">
          <Image
            src="/images/about-collage.webp"
            alt="Healthcare, education and family welfare"
            fill
            sizes="(max-width: 640px) 108vw, 620px"
            className="object-cover"
          />
        </div>
      </div>

      {/* Gold wave into the next section */}
      <svg
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 -bottom-px h-10 w-full sm:h-16 lg:h-20"
        aria-hidden="true"
      >
        <path d="M0 14C230 52 440 70 660 62 920 52 1160 6 1440 26V80H0Z" fill="var(--color-cream-50)" />
        <path d="M0 14C230 52 440 70 660 62 920 52 1160 6 1440 26" fill="none" stroke="var(--color-gold-500)" strokeWidth="7" />
      </svg>
    </section>
  );
}
