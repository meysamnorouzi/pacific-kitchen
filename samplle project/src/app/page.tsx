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
        <div
          className="absolute inset-0 scale-105 bg-cover bg-center hero-zoom"
          style={{ backgroundImage: `url(${images.hero})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#041109]/78 via-[#06150d]/68 to-[#041109]/92" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_35%,rgba(45,140,90,0.28),transparent_42%)]" />

        <div className="relative mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end px-5 pb-20 pt-36 md:px-8 md:pb-28">
          <p className="fade-up text-xs tracking-[0.34em] uppercase text-pg-leaf">
            {site.name}
          </p>
          <h1 className="fade-up fade-up-delay-1 mt-4 max-w-4xl font-display text-5xl leading-[0.98] text-white md:text-7xl">
            Stunning outdoor spaces, designed to last.
          </h1>
          <p className="fade-up fade-up-delay-2 mt-6 max-w-xl text-lg text-white/75">
            Discover the art of sustainable and beautiful landscapes —{" "}
            {site.tagline.toLowerCase()}.
          </p>
          <div className="fade-up fade-up-delay-3 mt-9 flex flex-wrap gap-4">
            <Link href="/contact" className="btn-primary">
              Get a Free Quote
            </Link>
            <a href={site.phoneHref} className="btn-ghost">
              Call Us Now
            </a>
          </div>
        </div>
      </section>

      <section className="leaf-pattern border-y border-pg-forest/10 bg-white/50 py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 md:grid-cols-2 md:px-8 lg:grid-cols-4">
          {highlights.map((item, index) => (
            <Reveal key={item.title} delay={index * 80}>
              <div className="border-l border-pg-forest/20 pl-5">
                <h2 className="font-display text-2xl text-pg-forest">
                  {item.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-pg-ink/70">
                  {item.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:grid-cols-2 md:px-8">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem]">
              <Image
                src={images.garden}
                alt="Landscaped garden pathway"
                width={1400}
                height={1100}
                className="h-full w-full object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#041109]/55 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <p className="text-xs tracking-[0.24em] uppercase text-pg-leaf">
                  About us
                </p>
                <p className="mt-2 font-display text-3xl">
                  Bringing your landscape dreams to life
                </p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div>
              <p className="text-xs tracking-[0.28em] uppercase text-pg-forest">
                About us
              </p>
              <h2 className="mt-3 font-display text-4xl text-pg-ink md:text-5xl">
                Outdoor craftsmanship with a personal touch
              </h2>
              <p className="mt-5 text-base leading-relaxed text-pg-ink/70">
                Led by {site.owner}, {site.name} puts customers first across{" "}
                {site.serviceArea}. We create and care for outdoor spaces
                tailored to your vision — with beauty, function, and excellence
                in every detail.
              </p>
              <ul className="mt-6 space-y-3 text-sm text-pg-ink/80">
                {[
                  "Residential gardening & landscape design",
                  "Commercial property upgrades",
                  "Hardscaping, fencing, and turf solutions",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-pg-forest" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link href="/about" className="btn-primary mt-8">
                Learn More
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-[#0b1711] py-20 text-white md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-xs tracking-[0.28em] uppercase text-pg-leaf">
                Our Services
              </p>
              <h2 className="mt-3 font-display text-4xl md:text-5xl">
                Comprehensive gardening and landscaping solutions
              </h2>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => (
              <Reveal key={service.slug} delay={(index % 4) * 70}>
                <Link
                  href={`/services/${service.slug}`}
                  className="service-link group block overflow-hidden rounded-3xl border border-white/10 bg-white/5"
                >
                  <div className="relative h-44 overflow-hidden">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="service-image object-cover"
                      sizes="(max-width: 768px) 100vw, 25vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0b1711] via-transparent to-transparent" />
                  </div>
                  <div className="p-5">
                    <h3 className="font-display text-2xl group-hover:text-pg-leaf">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/65">
                      {service.summary}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          <div className="mt-10">
            <Link href="/services" className="btn-primary">
              Explore Our Services
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-xs tracking-[0.28em] uppercase text-pg-forest">
                Why Us
              </p>
              <h2 className="mt-3 font-display text-4xl text-pg-ink md:text-5xl">
                Our commitment to you
              </h2>
            </div>
          </Reveal>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {whyUs.map((item, index) => (
              <Reveal key={item.title} delay={index * 90}>
                <div className="rounded-[1.6rem] bg-white/70 p-7 shadow-[0_20px_50px_rgba(16,32,24,0.06)] ring-1 ring-pg-forest/10">
                  <div className="font-display text-5xl text-pg-forest/25">
                    0{index + 1}
                  </div>
                  <h3 className="mt-3 font-display text-2xl text-pg-ink">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-pg-ink/70">
                    {item.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-8 md:pb-12">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <Reveal>
            <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs tracking-[0.28em] uppercase text-pg-forest">
                  Our Projects
                </p>
                <h2 className="mt-3 font-display text-4xl text-pg-ink md:text-5xl">
                  Recent outdoor transformations
                </h2>
              </div>
              <Link href="/projects" className="btn-primary">
                View All Projects
              </Link>
            </div>
          </Reveal>
          <div className="grid gap-5 md:grid-cols-3">
            {projects.slice(0, 3).map((project, index) => (
              <Reveal key={project.title} delay={index * 80}>
                <article className="group overflow-hidden rounded-[1.8rem]">
                  <div className="relative h-72 overflow-hidden">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover transition duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#041109]/85 via-[#041109]/2 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                      <p className="text-xs tracking-[0.2em] uppercase text-pg-leaf">
                        {project.category}
                      </p>
                      <h3 className="mt-2 font-display text-2xl">
                        {project.title}
                      </h3>
                      <p className="mt-1 text-sm text-white/70">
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

      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-xs tracking-[0.28em] uppercase text-pg-forest">
                Testimonials
              </p>
              <h2 className="mt-3 font-display text-4xl text-pg-ink md:text-5xl">
                Honest reviews from our customers
              </h2>
            </div>
          </Reveal>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {testimonials.map((item, index) => (
              <Reveal key={item.name} delay={index * 90}>
                <blockquote className="flex h-full flex-col rounded-[1.6rem] border border-pg-forest/10 bg-white/60 p-7">
                  <p className="flex-1 text-sm leading-relaxed text-pg-ink/75">
                    “{item.quote}”
                  </p>
                  <footer className="mt-6 border-t border-pg-forest/10 pt-4">
                    <div className="font-display text-xl text-pg-forest">
                      {item.name}
                    </div>
                    <div className="text-xs tracking-wide text-pg-ink/55">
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
