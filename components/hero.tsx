"use client";

import React from "react";
import Image from "next/image";
import { useLanguage } from "@/context/language-context";

/**
 * Homepage hero: a single photo of the gallery building at
 * night. The original photo is almost square, so it cannot
 * fill a wide screen without cropping half of it. Two files:
 * - hero-galerie.jpg, the original photo, shown whole and
 *   uncropped on phone (object-contain on the dark background);
 * - hero-galerie-large.jpg, the same photo extended to 16:9
 *   by mirroring its edges with a darkening fade, original
 *   pixels untouched in the centre, shown full bleed on
 *   desktop (object-cover).
 */
export function Hero() {
  const { t } = useLanguage();

  return (
    <section className="relative h-[82svh] md:h-[100svh] bg-[#1B0F08] text-white overflow-clip">
      {/* Phone: original photo, whole and uncropped */}
      <div className="relative h-full w-full md:hidden">
        <Image
          src="/hero-galerie.jpg"
          alt="La Galerie Artemis de nuit"
          fill
          priority
          className="object-contain"
          sizes="100vw"
        />
      </div>

      {/* Desktop: 16:9 extended photo, full bleed */}
      <div className="relative hidden h-full w-full md:block">
        <Image
          src="/hero-galerie-large.jpg"
          alt="La Galerie Artemis de nuit"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-black/30 via-transparent to-black/50 z-20" />

      {/* Ticker Marquee */}
      <div
        className="absolute left-0 right-0 z-30 pointer-events-none select-none overflow-hidden whitespace-nowrap font-archivo font-extrabold text-[clamp(2.4rem,7.5vw,8rem)] leading-none text-white/95"
        style={{ bottom: "10%" }}
        aria-hidden="true"
      >
        <div className="animate-ticker flex items-center">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="flex items-center shrink-0">
              <span className="tracking-tight">{t("headLine")}</span>
              <i className="inline-block w-[0.8em] h-[0.08em] mx-[0.45em] bg-gradient-to-r from-or to-or2 rounded-full" />
              <span className="tracking-tight">Artemis Galerie</span>
              <i className="inline-block w-[0.8em] h-[0.08em] mx-[0.45em] bg-gradient-to-r from-or to-or2 rounded-full" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
