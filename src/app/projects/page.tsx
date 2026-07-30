import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { images, projects, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Projects",
  description: `Browse recent kitchen and bath renovations by ${site.name}.`,
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Projects"
        title="Spaces transformed with intention"
        subtitle="A selection of kitchens and baths where material, light, and layout come together in quiet luxury."
        image={images.project1}
      />

      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, index) => (
              <Reveal key={project.title} delay={(index % 3) * 70}>
                <article className="group overflow-hidden">
                  <div className="relative h-80 overflow-hidden">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover transition duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-pk-deep/90 via-pk-deep/20 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                      <p className="eyebrow text-pk-gold">
                        {project.category}
                      </p>
                      <h2 className="mt-3 font-display text-[1.7rem] font-normal">
                        {project.title}
                      </h2>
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

      <CtaBand />
    </>
  );
}
