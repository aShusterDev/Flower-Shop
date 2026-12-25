import type { CSSProperties } from "react";

type FlakeSpec = {
  left: string;
  size: number;
  duration: string;
  delay: string;
  drift: string;
  opacity: number;
  tint: "white" | "champagne";
};

// Sparse, calm crystal snowflakes only (no round dots) for an uncluttered Nordic feel
const FESTIVE_FLAKES: FlakeSpec[] = [
  { left: "9%", size: 11, duration: "21s", delay: "-3s", drift: "16px", opacity: 0.42, tint: "white" },
  { left: "26%", size: 9, duration: "24s", delay: "-12s", drift: "-14px", opacity: 0.36, tint: "champagne" },
  { left: "44%", size: 12, duration: "22s", delay: "-7s", drift: "18px", opacity: 0.4, tint: "white" },
  { left: "63%", size: 10, duration: "25s", delay: "-16s", drift: "-16px", opacity: 0.36, tint: "champagne" },
  { left: "79%", size: 11, duration: "20s", delay: "-5s", drift: "14px", opacity: 0.42, tint: "white" },
  { left: "92%", size: 9, duration: "23s", delay: "-11s", drift: "-12px", opacity: 0.35, tint: "champagne" },
];

const SUBTLE_FLAKES: FlakeSpec[] = [
  { left: "14%", size: 10, duration: "23s", delay: "-4s", drift: "14px", opacity: 0.34, tint: "white" },
  { left: "41%", size: 9, duration: "26s", delay: "-14s", drift: "-14px", opacity: 0.3, tint: "champagne" },
  { left: "69%", size: 11, duration: "24s", delay: "-9s", drift: "16px", opacity: 0.34, tint: "white" },
  { left: "88%", size: 9, duration: "25s", delay: "-17s", drift: "-12px", opacity: 0.3, tint: "champagne" },
];

export default function WinterSnowfall({
  variant = "subtle",
}: {
  variant?: "subtle" | "festive";
}) {
  const flakes = variant === "festive" ? FESTIVE_FLAKES : SUBTLE_FLAKES;

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 overflow-hidden pointer-events-none select-none z-10"
    >
      {flakes.map((flake, i) => {
        const style = {
          left: flake.left,
          animationDuration: flake.duration,
          animationDelay: flake.delay,
          "--snow-drift": flake.drift,
          "--snow-opacity": String(flake.opacity),
        } as CSSProperties;

        return (
          <svg
            key={i}
            width={flake.size}
            height={flake.size}
            viewBox="0 0 18 18"
            fill="none"
            style={style}
            className={`snowflake-particle ${
              flake.tint === "champagne" ? "text-[#DFC79F]" : "text-white"
            }`}
          >
            <path
              d="M9 1.5V16.5M1.5 9H16.5M3.7 3.7L14.3 14.3M14.3 3.7L3.7 14.3"
              stroke="currentColor"
              strokeWidth="1.15"
              strokeLinecap="round"
            />
            <path
              d="M7.3 3.2L9 4.8L10.7 3.2M7.3 14.8L9 13.2L10.7 14.8M3.2 7.3L4.8 9L3.2 10.7M14.8 7.3L13.2 9L14.8 10.7"
              stroke="currentColor"
              strokeWidth="0.95"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        );
      })}
    </div>
  );
}
