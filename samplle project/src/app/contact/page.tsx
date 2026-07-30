import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { images, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${site.name} for a free landscaping quote.`,
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let’s plan your next outdoor transformation"
        subtitle="Tell us about your project and we’ll help you find the right design, build, or maintenance solution."
        image={images.contact}
        ctaHref="#quote-form"
        ctaLabel="Start Your Quote"
      />

      <section id="quote-form" className="py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 md:grid-cols-[0.9fr_1.1fr] md:px-8">
          <Reveal>
            <div>
              <p className="text-xs tracking-[0.28em] uppercase text-pg-forest">
                Get in touch
              </p>
              <h2 className="mt-3 font-display text-4xl text-pg-ink md:text-5xl">
                Free consultation. Clear next steps.
              </h2>
              <p className="mt-5 leading-relaxed text-pg-ink/70">
                Reach out by phone, email, or the form. Share a few details
                about your property and the service you need — we’ll follow up
                promptly.
              </p>

              <div className="mt-8 space-y-4">
                {[
                  { label: "Call", value: site.phone, href: site.phoneHref },
                  { label: "Email", value: site.email, href: site.emailHref },
                  { label: "Web", value: site.website, href: site.websiteUrl },
                  {
                    label: "Owner",
                    value: `${site.owner} · ${site.ownerTitle}`,
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl bg-white/70 p-5 ring-1 ring-pg-forest/10"
                  >
                    <div className="text-[0.65rem] tracking-[0.18em] uppercase text-pg-forest/60">
                      {item.label}
                    </div>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="mt-1 block text-lg text-pg-ink hover:text-pg-forest"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <div className="mt-1 text-lg text-pg-ink">{item.value}</div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="rounded-[2rem] bg-white/80 p-7 shadow-[0_30px_80px_rgba(16,32,24,0.08)] ring-1 ring-pg-forest/10 md:p-10">
              <h3 className="font-display text-3xl text-pg-ink">
                Request a free quote
              </h3>
              <p className="mt-2 text-sm text-pg-ink/65">
                Fill out the form and we’ll open an email draft to{" "}
                {site.email}.
              </p>
              <div className="mt-8">
                <ContactForm />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
