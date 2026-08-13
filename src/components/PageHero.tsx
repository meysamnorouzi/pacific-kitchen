import Image from "next/image";
import Link from "next/link";

type PageHeroProps = {
  eyebrow?: string;
  title: string;
  subtitle: string;
  image: string;
  alt?: string;
  ctaHref?: string;
  ctaLabel?: string;
};

export function PageHero({
  eyebrow,
  title,
  subtitle,
  image,
  alt = "",
  ctaHref = "/contact",
  ctaLabel = "Get a Free Quote",
}: PageHeroProps) {
  return (
    <section className="relative isolate min-h-[62vh] overflow-hidden pt-28">
      <div className="absolute inset-0 hero-zoom">
        <Image
          src={image}
          alt={alt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-pk-deep/95 via-pk-deep/78 to-pk-deep/45" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_28%,rgba(212,175,91,0.2),transparent_44%)]" />

      <div className="relative mx-auto flex max-w-7xl flex-col justify-end px-5 pb-16 pt-24 md:px-8 md:pb-24">
        {eyebrow ? <p className="eyebrow text-pk-gold">{eyebrow}</p> : null}
        <h1 className="mt-4 max-w-3xl text-4xl font-light tracking-[0.01em] text-white md:text-6xl md:leading-[1.15]">
          {title}
        </h1>
        <div className="gold-rule mt-6 w-20" />
        <p className="lead mt-5 max-w-2xl text-white/68">{subtitle}</p>
        <div className="mt-9">
          <Link href={ctaHref} className="btn-primary">
            {ctaLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
