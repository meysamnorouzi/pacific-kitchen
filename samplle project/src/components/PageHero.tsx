import Link from "next/link";

type PageHeroProps = {
  eyebrow?: string;
  title: string;
  subtitle: string;
  image: string;
  ctaHref?: string;
  ctaLabel?: string;
};

export function PageHero({
  eyebrow,
  title,
  subtitle,
  image,
  ctaHref = "/contact",
  ctaLabel = "Get a Free Quote",
}: PageHeroProps) {
  return (
    <section className="relative isolate min-h-[58vh] overflow-hidden pt-28">
      <div
        className="absolute inset-0 scale-105 bg-cover bg-center hero-zoom"
        style={{ backgroundImage: `url(${image})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#041109]/92 via-[#06150d]/72 to-[#041109]/45" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(45,140,90,0.22),transparent_40%)]" />

      <div className="relative mx-auto flex max-w-7xl flex-col justify-end px-5 pb-16 pt-20 md:px-8 md:pb-20">
        {eyebrow ? (
          <p className="text-xs tracking-[0.3em] uppercase text-pg-leaf">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="mt-3 max-w-3xl font-display text-4xl leading-[1.05] text-white md:text-6xl">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/75 md:text-lg">
          {subtitle}
        </p>
        <div className="mt-8">
          <Link href={ctaHref} className="btn-primary">
            {ctaLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
