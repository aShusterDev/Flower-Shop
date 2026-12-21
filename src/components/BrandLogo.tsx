import { BRAND } from "@/lib/brand";

type BrandLogoProps = {
  size?: "sm" | "md" | "lg";
  showSubtitle?: boolean;
  /** Default uses the Botanical Sage emblem badge requested by the user */
  variant?: "sage-badge" | "light";
};

export default function BrandLogo({
  size = "md",
  showSubtitle = true,
  variant = "sage-badge",
}: BrandLogoProps) {
  const badgeDims =
    size === "sm" ? "w-9 h-9" : size === "lg" ? "w-14 h-14" : "w-10 h-10";
  const svgDims = size === "sm" ? 20 : size === "lg" ? 32 : 24;
  const titleSize =
    size === "sm"
      ? "text-[12px] tracking-[0.18em]"
      : size === "lg"
      ? "text-[18px] tracking-[0.22em]"
      : "text-[13px] tracking-[0.2em]";
  const subSize =
    size === "lg"
      ? "text-[10px] tracking-[0.24em]"
      : "text-[8.5px] tracking-[0.22em]";

  const isLight = variant === "light";

  return (
    <div className="inline-flex items-center gap-3 select-none">
      {/* Botanical Sage Square Emblem with Conservatory Arch & Single Botanical Stem */}
      <div
        className={`${badgeDims} flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-[1.02]`}
        style={{
          backgroundColor: "#5E6E64",
          border: isLight ? "1px solid rgba(255,255,255,0.28)" : "1px solid #4B5A51",
        }}
      >
        <svg
          width={svgDims}
          height={Math.round(svgDims * 1.15)}
          viewBox="0 0 42 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M5 44V21A16 16 0 0 1 37 21V44H5Z"
            stroke="#FFFFFF"
            strokeWidth="1.6"
          />
          <path d="M21 44V17" stroke="#FFFFFF" strokeWidth="1.4" />
          <circle cx="21" cy="14" r="3" stroke="#FFFFFF" strokeWidth="1.4" />
          <path
            d="M21 25C16.5 25 13.5 22.5 12.5 19.5C15.8 19.5 19 21.5 21 25Z"
            stroke="#E5ECE6"
            strokeWidth="1.25"
            strokeLinejoin="round"
          />
          <path
            d="M21 25C25.5 25 28.5 22.5 29.5 19.5C26.2 19.5 23 21.5 21 25Z"
            stroke="#E5ECE6"
            strokeWidth="1.25"
            strokeLinejoin="round"
          />
          <path
            d="M21 34C17 34 14.5 32 13 29.5"
            stroke="#FFFFFF"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
          <path
            d="M21 34C25 34 27.5 32 29 29.5"
            stroke="#FFFFFF"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Wordmark */}
      <div className="leading-none text-left">
        <div
          className={`font-display uppercase font-medium ${titleSize} ${
            isLight ? "text-white" : "text-pine"
          }`}
        >
          {BRAND.name}
        </div>
        {showSubtitle && (
          <div
            className={`uppercase mt-1 ${subSize} ${
              isLight ? "text-white/75" : "text-sage"
            }`}
          >
            {BRAND.tagline}
          </div>
        )}
      </div>
    </div>
  );
}
