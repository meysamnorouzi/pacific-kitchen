import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { images, site, whyUs } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: `Learn about ${site.name}, owned by ${site.owner}, serving ${site.serviceArea}.`,
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="Crafting interiors that feel like home"
        subtitle={`With dedicated craftsmanship and a client-first approach, ${site.name} designs and renovates kitchens and baths that feel personal and enduring.`}
        image={images.about}
      />

      <section className="py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:grid-cols-2 md:px-8">
          <Reveal>
            <Image
              src={images.bathroom}
              alt="Renovated bathroom with refined finishes"
              width={1200}
              height={1400}
              className="object-cover"
            />
          </Reveal>
          <Reveal delay={100}>
            <div>
              <p className="eyebrow text-pk-brass">Our story</p>
              <h2 className="mt-4 font-display text-4xl font-normal text-pk-ink md:text-5xl md:leading-[1.08]">
                Quiet luxury. Precise execution.
              </h2>
              <div className="gold-rule mt-7 w-24" />
              <p className="lead mt-6 text-pk-mute">
                {site.name} was built on a simple promise: create kitchens and
                baths that look beautiful, work beautifully, and are finished
                with pride. Under the leadership of {site.owner},{" "}
                {site.ownerTitle}, we partner with homeowners across{" "}
                {site.serviceArea}.
              </p>
              <p className="mt-4 leading-relaxed text-pk-mute/95">
                From first consultation to final walkthrough, we listen closely,
                communicate clearly, and deliver work that elevates your home —
                whether that means a full kitchen remodel, a spa-like bath, or
                custom cabinetry and surfaces throughout.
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
                    className="border border-pk-gold/20 bg-white/50 p-4"
                  >
                    <div className="text-[0.65rem] tracking-[0.18em] uppercase text-pk-brass">
                      {item.label}
                    </div>
                    <div className="mt-1.5 font-display text-base font-normal text-pk-ink">
                      {item.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-pk-gold/15 bg-pk-mist/70 py-20">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <Reveal>
            <p className="eyebrow text-pk-brass">How we work</p>
            <h2 className="mt-4 font-display text-4xl font-normal text-pk-ink md:text-5xl">
              A process built for clarity
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-12 md:grid-cols-3">
            {whyUs.map((item, index) => (
              <Reveal key={item.title} delay={index * 90}>
                <div>
                  <div className="font-display text-6xl font-normal text-pk-gold/30">
                    0{index + 1}
                  </div>
                  <h3 className="mt-2 font-display text-[1.75rem] font-normal text-pk-ink">
                    {item.title}
                  </h3>
                  <p className="mt-4 text-[0.95rem] leading-relaxed text-pk-mute">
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
