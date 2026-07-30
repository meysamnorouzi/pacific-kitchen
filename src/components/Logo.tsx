import Image from "next/image";
import { images, site } from "@/lib/site";

type LogoProps = {
  className?: string;
  showWordmark?: boolean;
  variant?: "light" | "dark";
};

export function Logo({
  className = "",
  showWordmark = true,
  variant = "light",
}: LogoProps) {
  const titleColor = variant === "dark" ? "#d4af5b" : "#d4af5b";
  const muted = variant === "dark" ? "rgba(212,175,91,0.72)" : "rgba(212,175,91,0.68)";

  return (
    <div className={`flex items-center gap-3.5 ${className}`}>
      <Image
        src={images.logoMark}
        alt=""
        width={48}
        height={48}
        className="h-11 w-11 bg-transparent object-contain"
        style={{ background: "transparent" }}
        priority
        unoptimized
      />
      {showWordmark ? (
        <div className="leading-none">
          <div
            className="text-[1.05rem] font-normal tracking-[0.02em] md:text-[1.12rem]"
            style={{ color: titleColor }}
          >
            {site.shortName}
          </div>
          <div
            className="mt-1.5 text-[0.56rem] font-normal tracking-[0.28em] uppercase"
            style={{ color: muted }}
          >
            Renovation
          </div>
        </div>
      ) : null}
    </div>
  );
}
