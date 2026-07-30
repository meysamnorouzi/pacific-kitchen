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
              <h2 className="font-display text-4xl font-normal text-pk-ink md:leading-[1.15]">
                Exceptional results tailored to your vision
              </h2>
              <div className="gold-rule mt-7 w-24" />
              <p className="lead mt-6 text-pk-mute">
                {service.description}
              </p>
              <ul className="mt-8 space-y-4">
                {service.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 border border-pk-gold/15 bg-white/50 p-4"
                  >
                    <span className="mt-2 h-px w-4 shrink-0 bg-pk-gold" />
                    <span className="text-sm text-pk-ink/80">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="overflow-hidden">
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
          <h3 className="font-display text-3xl font-normal text-pk-ink">More services</h3>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {others.map((item) => (
              <Link
                key={item.slug}
                href={`/services/${item.slug}`}
                className="border border-pk-gold/15 bg-white/40 p-5 transition hover:border-pk-gold/40"
              >
                <div className="relative mb-4 h-40 overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover"
                    sizes="33vw"
                  />
                </div>
                <div className="font-display text-2xl font-normal text-pk-ink">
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
