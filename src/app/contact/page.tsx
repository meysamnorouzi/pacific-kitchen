import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { images, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${site.name} for a free kitchen or bath renovation quote.`,
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let’s plan your next renovation"
        subtitle="Tell us about your kitchen or bath project and we’ll help you find the right design, materials, and craftsmanship."
        image={images.contact}
        ctaHref="#quote-form"
        ctaLabel="Start Your Quote"
      />

      <section id="quote-form" className="py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 md:grid-cols-[0.9fr_1.1fr] md:px-8">
          <Reveal>
            <div>
              <p className="eyebrow text-pk-brass">Get in touch</p>
              <h2 className="mt-4 font-display text-4xl font-normal text-pk-ink md:text-5xl md:leading-[1.08]">
                Free consultation. Clear next steps.
              </h2>
              <div className="gold-rule mt-7 w-24" />
              <p className="lead mt-6 text-pk-mute">
                Reach out by phone, email, or the form. Share a few details
                about your home and the renovation you need — we’ll follow up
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
                    className="border border-pk-gold/20 bg-white/50 p-5"
                  >
                    <div className="text-[0.65rem] tracking-[0.18em] uppercase text-pk-brass">
                      {item.label}
                    </div>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="mt-1 block text-lg text-pk-ink transition hover:text-pk-brass"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <div className="mt-1 text-lg text-pk-ink">{item.value}</div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="border border-pk-gold/20 bg-white/75 p-7 shadow-[0_30px_80px_rgba(20,18,16,0.06)] md:p-10">
              <h3 className="font-display text-3xl font-normal text-pk-ink">
                Request a free quote
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-pk-mute">
                Fill out the form and we’ll open an email draft to {site.email}.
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
