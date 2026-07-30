import { site } from "@/lib/site";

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
  const green = variant === "light" ? "#2a7a4f" : "#3f9a68";
  const muted = variant === "light" ? "#5f8f72" : "#9bc5ab";

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <svg
        width="46"
        height="46"
        viewBox="0 0 96 96"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <title>{site.shortName}</title>
        {/* Interlocked PG monogram inspired by brand mark */}
        <path
          d="M30 14h22c12.7 0 23 10.3 23 23s-10.3 23-23 23H42v22c0 1.7-1.3 3-3 3h-6c-1.7 0-3-1.3-3-3V17c0-1.7 1.3-3 3-3z"
          fill={green}
        />
        <path
          d="M50 34c14.4 0 26 11.6 26 26S64.4 86 50 86c-8.3 0-15.7-3.9-20.5-10"
          stroke={green}
          strokeWidth="12"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M57 55c2.2 3.4 1.5 8-1.7 10.1-3.3 2.1-7.7 1.2-9.9-2-.7-1-1.1-2.1-1.2-3.2 2.4.5 4.9.2 7-.9 2.1-1.2 3.6-3.3 4.2-5.7.5.5 1.1 1.1 1.6 1.7z"
          fill="#07140d"
        />
      </svg>
      {showWordmark ? (
        <div className="leading-none">
          <div
            className="font-display text-[1.08rem] tracking-[0.14em] uppercase"
            style={{ color: green }}
          >
            {site.shortName}
          </div>
          <div
            className="mt-1 text-[0.62rem] font-medium tracking-[0.3em] uppercase"
            style={{ color: muted }}
          >
            Landscaping
          </div>
        </div>
      ) : null}
    </div>
  );
}
