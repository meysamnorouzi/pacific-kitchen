import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { services } from "@/lib/site";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) return { title: "Service" };
  return {
    title: service.title,
    description: service.summary,
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();

  const others = services.filter((item) => item.slug !== slug).slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow="Service"
        title={service.title}
        subtitle={service.summary}
        image={service.image}
      />

      <section className="py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 md:grid-cols-[1.2fr_0.8fr] md:px-8">
          <Reveal>
            <div>
              <h2 className="font-display text-4xl text-pg-ink">
                Exceptional results tailored to your vision
              </h2>
              <p className="mt-5 text-base leading-relaxed text-pg-ink/70">
                {service.description}
              </p>
              <ul className="mt-8 space-y-4">
                {service.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 rounded-2xl bg-white/70 p-4 ring-1 ring-pg-forest/10"
                  >
                    <span className="mt-1 h-2 w-2 rounded-full bg-pg-forest" />
                    <span className="text-sm text-pg-ink/80">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="overflow-hidden rounded-[2rem]">
              <Image
                src={service.image}
                alt={service.title}
                width={900}
                height={1100}
                className="h-full w-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="pb-8">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <h3 className="font-display text-3xl text-pg-ink">More services</h3>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {others.map((item) => (
              <Link
                key={item.slug}
                href={`/services/${item.slug}`}
                className="rounded-3xl bg-white/70 p-5 ring-1 ring-pg-forest/10 transition hover:ring-pg-forest/30"
              >
                <div className="relative mb-4 h-40 overflow-hidden rounded-2xl">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover"
                    sizes="33vw"
                  />
                </div>
                <div className="font-display text-2xl text-pg-ink">
                  {item.title}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
