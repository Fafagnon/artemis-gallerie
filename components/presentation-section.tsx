"use client";

import React from "react";
import { useLanguage } from "@/context/language-context";

/**
 * Two editorial sections after the hero, from Sam's model,
 * adapted to the site identity (Archivo, site margins, hero
 * dark brown instead of pure black):
 * 1. "Qui sommes-nous ?" on white: story on the left, the
 *    gallery's belief set very large on the right, then the
 *    three activities as full-width rows.
 * 2. "Notre vision" on dark: vision statement on the left,
 *    disciplines stacked very large on the right.
 */
export function PresentationSection() {
  const { lang } = useLanguage();
  const fr = lang === "fr";

  const activities = fr
    ? [
        {
          title: "Expositions temporaires",
          text: "6 à 8 par an, avec des vernissages ouverts au public.",
        },
        {
          title: "Représentation et promotion des artistes",
          text: "Artistes émergents et confirmés, locaux et internationaux.",
        },
        {
          title: "Ventes et accompagnement de collection",
          text: "Conseils aux amateurs et collectionneurs privés ou institutionnels.",
        },
      ]
    : [
        {
          title: "Temporary exhibitions",
          text: "6 to 8 a year, with openings open to the public.",
        },
        {
          title: "Artist representation and promotion",
          text: "Emerging and established artists, local and international.",
        },
        {
          title: "Sales and collection advisory",
          text: "Guidance for private and institutional collectors and art lovers.",
        },
      ];

  const disciplines = fr
    ? ["Peinture", "Sculpture", "Performance", "Art numérique"]
    : ["Painting", "Sculpture", "Performance", "Digital art"];

  return (
    <div className="font-archivo">
      {/* 1. Qui sommes-nous ? */}
      <section id="galerie" className="bg-wall px-[var(--m)] py-20 text-tx md:py-32">
        <div className="mx-auto max-w-[1120px]">
          <div className="flex flex-wrap items-start gap-x-24 gap-y-16">
            <div className="flex-[1_1_320px]">
              <h2 className="mb-8 text-[22px] font-semibold">
                {fr ? "Qui sommes-nous ?" : "Who we are"}
              </h2>
              <p className="text-[17px] leading-[1.7]">
                {fr
                  ? "La Galerie Artemis est un espace dédié à la création contemporaine africaine, situé au cœur de Lomé, dans le quartier de Forever. Fondée en 2024 par Diane HANVI, la galerie a pour mission de soutenir la scène artistique actuelle en offrant une plateforme dynamique pour les artistes émergents et confirmés, tant locaux qu’internationaux."
                  : "Artemis Galerie is a space dedicated to contemporary African creation, located in the heart of Lomé, in the Forever district. Founded in 2024 by Diane HANVI, the gallery’s mission is to support today’s art scene by offering a dynamic platform for emerging and established artists, both local and international."}
              </p>
            </div>
            <p className="flex-[2_1_480px] text-[clamp(28px,3.4vw,44px)] font-medium leading-[1.22] tracking-[-0.015em]">
              {fr
                ? "Nous croyons en un art accessible, audacieux et engagé, et nous œuvrons pour tisser un lien vivant entre les œuvres, les artistes et le public."
                : "We believe in art that is accessible, bold and engaged, and we work to weave a living bond between artworks, artists and the public."}
            </p>
          </div>

          <div className="mt-24 border-t border-tx">
            {activities.map((activity) => (
              <div
                key={activity.title}
                className="flex flex-wrap gap-x-24 gap-y-2 border-b border-tx/20 py-6"
              >
                <h3 className="flex-[1_1_320px] text-xl font-semibold">{activity.title}</h3>
                <p className="flex-[2_1_480px] text-[17px] leading-[1.6]">{activity.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Notre vision */}
      <section id="vision" className="bg-[#1B0F08] px-[var(--m)] py-20 text-[#F0F0EE] md:py-32">
        <div className="mx-auto flex max-w-[1120px] flex-wrap items-end gap-x-24 gap-y-[72px]">
          <div className="flex-[1_1_440px]">
            <h2 className="mb-12 text-[22px] font-semibold">
              {fr ? "Notre vision" : "Our vision"}
            </h2>
            <p className="mb-8 text-[clamp(26px,2.8vw,36px)] font-medium leading-[1.3]">
              {fr
                ? "La galerie se veut un lieu d’échange, de réflexion et de découverte."
                : "The gallery is a place of exchange, reflection and discovery."}
            </p>
            <p className="text-[17px] leading-[1.7] text-white/80">
              {fr
                ? "Chaque exposition est pensée comme une expérience immersive où les disciplines se croisent. Nous accordons une place particulière aux pratiques contemporaines qui interrogent le monde, l’humain, la mémoire et les enjeux sociétaux actuels."
                : "Each exhibition is conceived as an immersive experience where disciplines meet. We give a special place to contemporary practices that question the world, humanity, memory and today’s societal issues."}
            </p>
          </div>
          <ul
            aria-label={fr ? "Disciplines" : "Disciplines"}
            className="flex-[1_1_440px] text-[clamp(36px,5vw,64px)] font-medium leading-[1.3] tracking-[-0.02em]"
          >
            {disciplines.map((discipline) => (
              <li key={discipline} className="border-b border-white/25 last:border-b-0">
                {discipline}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
