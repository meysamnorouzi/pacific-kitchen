import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

export function CtaBand() {
  return (
    <section className="relative isolate overflow-hidden py-28 text-white md:py-36">
      <div className="absolute inset-0 scale-105">
        <Image
          src="/brand/cta-banner.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>
      <div className="absolute inset-0 bg-pk-deep/84" />
      <div className="absolute inset-0 bg-gradient-to-b from-pk-deep/70 via-pk-deep/60 to-pk-deep/90" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(212,175,91,0.12),transparent_50%)]" />

      <div className="relative mx-auto max-w-3xl px-5 text-center md:px-8">
        <p className="eyebrow text-pk-gold">Begin your renovation</p>
        <h2
          className="mx-auto mt-5 max-w-[20ch] text-[2.5rem] font-light leading-[1.15] tracking-[0.01em] text-white md:mt-6 md:max-w-none md:text-5xl md:leading-[1.15] lg:text-[3.25rem]"
          style={{ textShadow: "0 2px 24px rgba(0,0,0,0.4)" }}
        >
          Ready to elevate your kitchen or bath?
        </h2>
        <div className="gold-rule mx-auto mt-7 w-28 md:mt-8 md:w-40" />
        <p
          className="lead mx-auto mt-6 max-w-md text-white/88 md:mt-7 md:max-w-lg"
          style={{ textShadow: "0 1px 14px rgba(0,0,0,0.3)" }}
        >
          Share your vision with {site.shortName}. We will guide materials,
          layout, and craftsmanship from first conversation to final reveal.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4 md:mt-12">
          <Link href="/contact" className="btn-primary">
            Get a Free Quote
          </Link>
          <a href={site.phoneHref} className="btn-ghost">
            Call {site.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
