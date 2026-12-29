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
 * - hero-galerie-large.jpg, the 16:9 landscape version, shown
 *   full bleed on desktop (object-cover).
 * The title is static, bottom left: a small gold eyebrow and
 * the gallery name in large Archivo.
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
          className="object-contain object-top"
          sizes="100vw"
        />
      </div>

      {/* Desktop: 16:9 landscape photo, full bleed */}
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
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-black/40 via-transparent to-black/60 z-20" />

      {/* Static title, bottom left */}
      <div className="absolute z-30 left-[var(--m)] bottom-[6%] md:bottom-[9%] pointer-events-none select-none [text-shadow:0_2px_24px_rgba(0,0,0,0.55)]">
        <p className="font-archivo font-bold uppercase tracking-[0.35em] text-or2 text-[clamp(0.7rem,1.4vw,1rem)] mb-3 md:mb-4">
          {t("heroEyebrow")}
        </p>
        <h1 className="font-archivo font-extrabold uppercase tracking-tight leading-[0.95] text-white text-[clamp(2.6rem,7vw,6.5rem)]">
          Artemis
          <br />
          Galerie
        </h1>
      </div>
    </section>
  );
}
