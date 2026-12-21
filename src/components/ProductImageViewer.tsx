"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type ProductImageViewerProps = {
  src: string;
  alt: string;
  title: string;
  vessel: string;
  price: number;
};

export default function ProductImageViewer({
  src,
  alt,
  title,
  vessel,
  price,
}: ProductImageViewerProps) {
  const [open, setOpen] = useState(false);
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setZoomed(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const handleClose = () => {
    setOpen(false);
    setZoomed(false);
  };

  return (
    <>
      {/* Trigger Thumbnail Plinth */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`View full image of ${title}`}
        className="group zoom-frame relative block aspect-square w-full bg-chalk text-left cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-pine"
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="zoom-img object-cover"
        />

        {/* Subtle Architectural Expand Cue */}
        <span className="absolute bottom-3 right-3 z-10 inline-flex items-center gap-1.5 bg-chalk/92 border border-hairline px-3 py-1.5 text-[10px] tracking-[0.18em] uppercase text-pine backdrop-blur-xs transition-all duration-300 group-hover:bg-pine group-hover:text-chalk group-hover:border-pine">
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"
            />
          </svg>
          <span>Full Photo</span>
        </span>
      </button>

      {/* Full-Screen Gallery Lightbox Overlay */}
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${title} full image view`}
          onClick={handleClose}
          className="fixed inset-0 z-[100] flex flex-col bg-[#141F19]/95 backdrop-blur-sm animate-fade-in"
        >
          {/* Top Bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex items-center justify-between gap-4 px-4 sm:px-8 py-4 border-b border-white/15 shrink-0"
          >
            <div className="min-w-0">
              <p className="text-[10px] tracking-[0.24em] uppercase text-white/60">
                Full Arrangement View
              </p>
              <p className="font-display text-sm sm:text-base text-white truncate">
                {title} — ${price}.00 CAD
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setZoomed((z) => !z)}
                className="px-3.5 py-2 border border-white/25 text-white/90 text-[10.5px] tracking-[0.18em] uppercase hover:bg-white/10 transition-colors cursor-pointer"
              >
                {zoomed ? "Fit Screen" : "Zoom In"}
              </button>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close full image view"
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-chalk text-pine text-[10.5px] tracking-[0.2em] uppercase font-medium hover:bg-mist transition-colors cursor-pointer"
              >
                <span>Close</span>
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18 18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
          </div>

          {/* Center Full-Uncropped Image Stage */}
          <div className="flex-1 min-h-0 flex items-center justify-center p-4 sm:p-8 overflow-auto">
            <div
              onClick={(e) => {
                e.stopPropagation();
                setZoomed((z) => !z);
              }}
              className={`relative transition-transform duration-500 ease-out ${
                zoomed
                  ? "w-[min(92vw,1100px)] h-[min(86vh,1100px)] scale-[1.35] cursor-zoom-out"
                  : "w-full h-full max-w-5xl max-h-[78vh] scale-100 cursor-zoom-in"
              }`}
            >
              <Image
                src={src}
                alt={alt}
                fill
                sizes="100vw"
                className="object-contain select-none"
                priority
              />
            </div>
          </div>

          {/* Bottom Vessel Caption Strip */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="px-4 sm:px-8 py-3.5 border-t border-white/15 flex flex-wrap items-center justify-between gap-2 text-[11px] text-white/70 shrink-0"
          >
            <span className="truncate">{vessel}</span>
            <span className="text-[10px] tracking-[0.18em] uppercase text-white/50 hidden sm:inline">
              Click image to {zoomed ? "fit" : "zoom"} · Press ESC or click outside to close
            </span>
          </div>
        </div>
      )}
    </>
  );
}
