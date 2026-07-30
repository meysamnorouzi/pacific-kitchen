import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { images, projects, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Projects",
  description: `Browse completed landscaping projects by ${site.name}.`,
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Projects"
        title="From intimate gardens to full property upgrades"
        subtitle="Each project reflects our commitment to quality, clean installation, and outdoor spaces that feel intentional."
        image={images.patio}
      />

      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, index) => (
              <Reveal key={project.title} delay={(index % 3) * 70}>
                <article className="group overflow-hidden rounded-[1.8rem] bg-white/60 ring-1 ring-pg-forest/10">
                  <div className="relative h-72 overflow-hidden">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover transition duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#041109]/8 via-transparent to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                      <p className="text-xs tracking-[0.2em] uppercase text-pg-leaf">
                        {project.category}
                      </p>
                      <h2 className="mt-2 font-display text-2xl">
                        {project.title}
                      </h2>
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

      <CtaBand />
    </>
  );
}
