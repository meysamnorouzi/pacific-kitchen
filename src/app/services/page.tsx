import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { images, services, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description: `Explore kitchen and bath renovation services from ${site.name}.`,
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Everything your renovation needs"
        subtitle="From full kitchen remodels to spa baths, cabinetry, surfaces, and finishing details — we guide every layer of the transformation."
        image={images.kitchen}
      />

      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            {services.map((service, index) => (
              <Reveal key={service.slug} delay={(index % 2) * 80}>
                <Link
                  href={`/services/${service.slug}`}
                  className="service-link group grid overflow-hidden border border-pk-gold/15 bg-white/40 md:grid-cols-[1fr_1.1fr]"
                >
                  <div className="relative min-h-52 overflow-hidden">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="service-image object-cover"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                  <div className="flex flex-col justify-center p-7">
                    <h2 className="font-display text-3xl font-normal text-pk-ink transition group-hover:text-pk-brass">
                      {service.title}
                    </h2>
                    <p className="mt-3 text-[0.95rem] leading-relaxed text-pk-mute">
                      {service.summary}
                    </p>
                    <span className="eyebrow mt-6 block text-pk-gold">
                      View details →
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
