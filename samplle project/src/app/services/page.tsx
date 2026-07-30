import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { images, services, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description: `Explore gardening and landscaping services from ${site.name}.`,
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title="From innovative design to meticulous maintenance"
        subtitle="Explore our full range of gardening and landscaping services designed to enhance the beauty and function of your outdoor spaces."
        image={images.turf}
      />

      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            {services.map((service, index) => (
              <Reveal key={service.slug} delay={(index % 2) * 80}>
                <Link
                  href={`/services/${service.slug}`}
                  className="service-link group grid overflow-hidden rounded-[1.8rem] bg-white/70 ring-1 ring-pg-forest/10 md:grid-cols-[0.9fr_1.1fr]"
                >
                  <div className="relative min-h-56 overflow-hidden">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="service-image object-cover"
                      sizes="(max-width: 768px) 100vw, 40vw"
                    />
                  </div>
                  <div className="flex flex-col justify-center p-7">
                    <h2 className="font-display text-3xl text-pg-ink group-hover:text-pg-forest">
                      {service.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-pg-ink/70">
                      {service.summary}
                    </p>
                    <span className="mt-5 text-xs tracking-[0.2em] uppercase text-pg-forest">
                      View service →
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
