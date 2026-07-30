import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { images, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: `Learn about ${site.name}, owned by ${site.owner}, serving ${site.serviceArea}.`,
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="Bringing your landscape dreams to life"
        subtitle={`With dedicated craftsmanship and a client-first approach, ${site.name} designs, builds, and maintains outdoor spaces that feel personal and enduring.`}
        image={images.about}
      />

      <section className="py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:grid-cols-2 md:px-8">
          <Reveal>
            <Image
              src={images.garden}
              alt="Garden landscaping work"
              width={1200}
              height={1400}
              className="rounded-[2rem] object-cover"
            />
          </Reveal>
          <Reveal delay={100}>
            <div>
              <p className="text-xs tracking-[0.28em] uppercase text-pg-forest">
                Our story
              </p>
              <h2 className="mt-3 font-display text-4xl text-pg-ink md:text-5xl">
                Rooted in care. Built with precision.
              </h2>
              <p className="mt-5 leading-relaxed text-pg-ink/70">
                {site.name} was built on a simple promise: create outdoor spaces
                that look beautiful, work well, and are maintained with pride.
                Under the leadership of {site.owner}, Owner, we partner with
                homeowners and property managers across {site.serviceArea}.
              </p>
              <p className="mt-4 leading-relaxed text-pg-ink/70">
                From first consultation to final walkthrough, we listen closely,
                communicate clearly, and deliver work that elevates your
                property — whether that means a fresh lawn, a new driveway, a
                retaining wall, or a complete outdoor redesign.
              </p>
              <div className="mt-8 grid grid-cols-2 gap-4">
                {[
                  { label: "Focus", value: site.tagline },
                  { label: "Service area", value: site.serviceArea },
                  { label: "Phone", value: site.phone },
                  { label: "Email", value: site.email },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl bg-white/70 p-4 ring-1 ring-pg-forest/10"
                  >
                    <div className="text-[0.65rem] tracking-[0.18em] uppercase text-pg-forest/60">
                      {item.label}
                    </div>
                    <div className="mt-1 text-sm font-medium text-pg-ink">
                      {item.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="leaf-pattern border-y border-pg-forest/10 bg-white/40 py-20">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <Reveal>
            <h2 className="max-w-2xl font-display text-4xl text-pg-ink md:text-5xl">
              How we work with you
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                title: "Design",
                body: "We walk your property, understand your goals, and shape a plan that fits your lifestyle and budget.",
              },
              {
                title: "Build",
                body: "Our team installs with clean craftsmanship — solid bases, thoughtful drainage, and finishes that last.",
              },
              {
                title: "Maintain",
                body: "Optional care keeps your landscape sharp through every season, so the investment keeps paying off.",
              },
            ].map((item, index) => (
              <Reveal key={item.title} delay={index * 90}>
                <div className="rounded-[1.6rem] bg-[#0b1711] p-7 text-white">
                  <div className="text-xs tracking-[0.24em] uppercase text-pg-leaf">
                    0{index + 1}
                  </div>
                  <h3 className="mt-3 font-display text-3xl">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/70">
                    {item.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
