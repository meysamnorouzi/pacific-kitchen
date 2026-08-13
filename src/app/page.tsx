import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { Reveal } from "@/components/Reveal";
import {
  highlights,
  images,
  projects,
  services,
  site,
  testimonials,
  whyUs,
} from "@/lib/site";

export default function HomePage() {
  return (
    <>
      <section className="relative isolate min-h-[100svh] overflow-hidden">
        <div className="absolute inset-0 hero-zoom">
          <Image
            src={images.hero}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-[center_40%]"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-pk-deep/70 via-pk-deep/55 to-pk-deep/90" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(212,175,91,0.18),transparent_46%)]" />

        <div className="relative mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end px-5 pb-20 pt-36 md:px-8 md:pb-28">
          <p className="fade-up text-[1.65rem] font-light tracking-[0.02em] text-pk-gold md:text-[2rem]">
            {site.shortName}
          </p>
          <h1 className="fade-up fade-up-delay-1 mt-5 max-w-4xl text-4xl font-light leading-[1.12] tracking-[0.01em] text-white md:text-6xl lg:text-[4.4rem]">
            Kitchens and baths, crafted to last.
          </h1>
          <div className="fade-up fade-up-delay-1 gold-rule mt-6 w-28 md:w-36" />
          <p className="fade-up fade-up-delay-2 lead mt-6 max-w-lg text-white/72">
            Refined renovations with quiet luxury — {site.tagline.toLowerCase()}.
          </p>
          <div className="fade-up fade-up-delay-3 mt-10 flex flex-wrap gap-4">
            <Link href="/contact" className="btn-primary">
              Get a Free Quote
            </Link>
            <a href={site.phoneHref} className="btn-ghost">
              Call Us Now
            </a>
          </div>
        </div>
      </section>

      <section className="border-y border-pk-gold/20 bg-pk-mist/90 py-16 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 md:grid-cols-2 md:px-8 lg:grid-cols-4 lg:gap-8">
          {highlights.map((item, index) => (
            <Reveal key={item.title} delay={index * 80}>
              <div className="border-l border-pk-gold/40 pl-5">
                <h2 className="font-display text-[1.65rem] font-normal text-pk-ink">
                  {item.title}
                </h2>
                <p className="mt-3 text-[0.92rem] leading-relaxed text-pk-mute">
                  {item.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-pk-mist/80 py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 md:grid-cols-2 md:items-center md:gap-16 md:px-8">
          <Reveal>
            <div className="relative aspect-[5/4] w-full overflow-hidden">
              <Image
                src={images.kitchen}
                alt="Modern renovated kitchen interior"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-pk-deep/75 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-7 text-white">
                <p className="eyebrow text-pk-gold">About us</p>
                <p className="mt-3 text-3xl font-light md:text-4xl">
                  Spaces shaped by light and material
                </p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="flex flex-col justify-center">
              <p className="eyebrow text-pk-brass">About us</p>
              <h2 className="mt-4 text-4xl font-light text-pk-ink md:text-5xl md:leading-[1.15]">
                Interior craftsmanship with a personal touch
              </h2>
              <div className="gold-rule mt-7 w-24" />
              <p className="lead mt-6 text-pk-mute">
                Led by {site.owner}, {site.name} partners with homeowners across{" "}
                {site.serviceArea} to create kitchens and baths that feel calm,
                luminous, and distinctly yours.
              </p>
              <ul className="mt-7 space-y-3.5 text-[0.95rem] text-pk-ink/80">
                {[
                  "Full kitchen remodeling and refresh",
                  "Primary and ensuite bathroom renovations",
                  "Custom cabinetry, surfaces, and fixtures",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-2.5 h-px w-5 shrink-0 bg-pk-gold" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link href="/about" className="btn-primary mt-9 self-start">
                Learn More
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="relative marble-surface py-24 text-white md:py-32">
        <div className="relative mx-auto max-w-7xl px-5 md:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <p className="eyebrow text-pk-gold">Our Services</p>
              <h2 className="mt-4 font-display text-4xl font-normal md:text-5xl md:leading-[1.08]">
                Kitchen and bath solutions, end to end
              </h2>
            </div>
          </Reveal>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <Reveal key={service.slug} delay={(index % 3) * 70}>
                <Link
                  href={`/services/${service.slug}`}
                  className="service-link group block overflow-hidden border border-white/10 bg-white/[0.03] transition hover:border-pk-gold/35"
                >
                  <div className="relative h-52 overflow-hidden">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="service-image object-cover"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-pk-deep via-pk-deep/20 to-transparent" />
                  </div>
                  <div className="p-7">
                    <h3 className="font-display text-[1.75rem] font-normal transition group-hover:text-pk-gold">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-[0.92rem] leading-relaxed text-white/58">
                      {service.summary}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          <div className="mt-12">
            <Link href="/services" className="btn-primary">
              Explore Our Services
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white/70 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <p className="eyebrow text-pk-brass">Why Us</p>
              <h2 className="mt-4 text-4xl font-light text-pk-ink md:text-5xl">
                Our commitment to you
              </h2>
            </div>
          </Reveal>
          <div className="mt-12 grid gap-10 md:mt-16 md:grid-cols-3 md:gap-12">
            {whyUs.map((item, index) => (
              <Reveal key={item.title} delay={index * 90}>
                <div className="border-t border-pk-gold/30 pt-8">
                  <div className="text-5xl font-light text-pk-gold/40 md:text-6xl">
                    0{index + 1}
                  </div>
                  <h3 className="mt-4 text-[1.75rem] font-light text-pk-ink">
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

      <section className="bg-pk-mist/60 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <Reveal>
            <div className="mb-12 flex flex-wrap items-end justify-between gap-5">
              <div>
                <p className="eyebrow text-pk-brass">Our Projects</p>
                <h2 className="mt-4 text-4xl font-light text-pk-ink md:text-5xl">
                  Recent transformations
                </h2>
              </div>
              <Link href="/projects" className="btn-primary">
                View All Projects
              </Link>
            </div>
          </Reveal>
          <div className="grid gap-6 md:grid-cols-3">
            {projects.slice(0, 3).map((project, index) => (
              <Reveal key={project.title} delay={index * 80}>
                <article className="group overflow-hidden">
                  <div className="relative h-[22rem] overflow-hidden">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover transition duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-pk-deep/92 via-pk-deep/30 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-7 text-white">
                      <p className="eyebrow text-pk-gold">{project.category}</p>
                      <h3 className="mt-3 font-display text-[1.7rem] font-normal">
                        {project.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-white/60">
                        {project.location}
                      </p>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <p className="eyebrow text-pk-brass">Testimonials</p>
              <h2 className="mt-4 font-display text-4xl font-normal text-pk-ink md:text-5xl">
                Voices from our clients
              </h2>
            </div>
          </Reveal>
          <div className="mt-14 grid gap-10 lg:grid-cols-3">
            {testimonials.map((item, index) => (
              <Reveal key={item.name} delay={index * 90}>
                <blockquote className="flex h-full flex-col border-t border-pk-gold/35 pt-7">
                  <p className="flex-1 text-[1.05rem] leading-relaxed text-pk-mute">
                    “{item.quote}”
                  </p>
                  <footer className="mt-8">
                    <div className="font-display text-xl font-normal text-pk-ink">
                      {item.name}
                    </div>
                    <div className="mt-1 text-xs tracking-[0.12em] text-pk-mute">
                      {item.role}
                    </div>
                  </footer>
                </blockquote>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
