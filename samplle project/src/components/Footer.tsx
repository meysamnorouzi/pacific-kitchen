import Link from "next/link";
import { Logo } from "@/components/Logo";
import { nav, services, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#060d09] text-white">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(ellipse at 20% 0%, rgba(31,107,69,0.35), transparent 50%), radial-gradient(ellipse at 90% 100%, rgba(20,90,55,0.25), transparent 45%)",
        }}
      />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-[1.3fr_1fr_1fr] md:px-8">
        <div>
          <Logo />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/65">
            {site.tagline}. Crafting outdoor spaces with care across{" "}
            {site.serviceArea}.
          </p>
          <div className="mt-6 space-y-2 text-sm text-white/75">
            <a className="block hover:text-pg-leaf" href={site.phoneHref}>
              {site.phone}
            </a>
            <a className="block hover:text-pg-leaf" href={site.emailHref}>
              {site.email}
            </a>
            <p>{site.website}</p>
          </div>
        </div>

        <div>
          <h3 className="font-display text-xl text-pg-leaf">Explore</h3>
          <ul className="mt-4 space-y-2 text-sm text-white/70">
            {nav.map((item) => (
              <li key={item.href}>
                <Link className="hover:text-white" href={item.href}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-xl text-pg-leaf">Services</h3>
          <ul className="mt-4 space-y-2 text-sm text-white/70">
            {services.slice(0, 6).map((service) => (
              <li key={service.slug}>
                <Link
                  className="hover:text-white"
                  href={`/services/${service.slug}`}
                >
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="relative border-t border-white/10 px-5 py-5 text-center text-xs tracking-wide text-white/45 md:px-8">
        © {new Date().getFullYear()} {site.name}. All rights reserved.
      </div>
    </footer>
  );
}
