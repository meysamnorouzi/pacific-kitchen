import Link from "next/link";
import { Logo } from "@/components/Logo";
import { nav, services, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-pk-gold/20 marble-surface text-white">
      <div className="relative mx-auto grid max-w-7xl gap-14 px-5 py-20 md:grid-cols-[1.4fr_1fr_1fr] md:px-8">
        <div>
          <Logo />
          <p className="mt-6 max-w-sm text-[0.95rem] leading-relaxed text-white/55">
            {site.tagline}. Crafting refined kitchens and baths across{" "}
            {site.serviceArea}.
          </p>
          <div className="mt-7 space-y-2.5 text-sm text-white/72">
            <a className="block transition hover:text-pk-gold" href={site.phoneHref}>
              {site.phone}
            </a>
            <a className="block transition hover:text-pk-gold" href={site.emailHref}>
              {site.email}
            </a>
            <p>{site.website}</p>
          </div>
        </div>

        <div>
          <h3 className="text-2xl font-light tracking-[0.02em] text-pk-gold">Explore</h3>
          <ul className="mt-5 space-y-2.5 text-sm text-white/60">
            {nav.map((item) => (
              <li key={item.href}>
                <Link className="transition hover:text-white" href={item.href}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-2xl font-light tracking-[0.02em] text-pk-gold">Services</h3>
          <ul className="mt-5 space-y-2.5 text-sm text-white/60">
            {services.slice(0, 6).map((service) => (
              <li key={service.slug}>
                <Link
                  className="transition hover:text-white"
                  href={`/services/${service.slug}`}
                >
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="relative border-t border-pk-gold/12 px-5 py-6 text-center text-[0.68rem] tracking-[0.18em] uppercase text-white/35 md:px-8">
        © {new Date().getFullYear()} {site.name}. All rights reserved.
      </div>
    </footer>
  );
}
