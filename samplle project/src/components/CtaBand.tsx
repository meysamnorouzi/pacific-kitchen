import Link from "next/link";
import { site } from "@/lib/site";

export function CtaBand() {
  return (
    <section className="relative overflow-hidden bg-[#08140e] py-20 text-white">
      <div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "radial-gradient(circle at 15% 50%, rgba(31,107,69,0.45), transparent 35%), radial-gradient(circle at 85% 40%, rgba(18,70,45,0.4), transparent 40%)",
        }}
      />
      <div className="relative mx-auto max-w-4xl px-5 text-center md:px-8">
        <p className="text-xs tracking-[0.28em] uppercase text-pg-leaf">
          Ready when you are
        </p>
        <h2 className="mt-4 font-display text-3xl md:text-5xl">
          Ready to transform your outdoor space?
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-white/70">
          Contact us today to schedule a consultation or learn more about how{" "}
          {site.shortName} can design, build, and maintain your landscape.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link href="/contact" className="btn-primary">
            Get a Free Quote
          </Link>
          <a href={site.phoneHref} className="btn-ghost">
            Call {site.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
