"use client";

import React from "react";
import { useLanguage } from "@/context/language-context";

/**
 * Two editorial sections after the hero:
 * 1. "Qui sommes-nous ?" dark block: eyebrow, large title, one
 *    discreet line of key facts, the gallery story with its
 *    belief as a pull quote, then the three activities numbered.
 * 2. "Notre vision" light manifesto block: the vision statement
 *    set large and centred, disciplines listed below.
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

  return (
    <>
      {/* 1. Qui sommes-nous ? */}
      <section id="galerie" className="bg-[#1B0F08] text-[#F0F0EE] px-[var(--m)] py-[clamp(80px,10vw,140px)]">
        <h2 className="font-archivo font-extrabold uppercase tracking-tight leading-[0.95] text-[clamp(2.1rem,4.5vw,4rem)]">
          {fr ? (
            <>
              Qui <br className="md:hidden" />
              sommes-nous ?
            </>
          ) : (
            "Who we are"
          )}
        </h2>
        <p className="mt-6 font-archivo font-bold uppercase tracking-[0.25em] text-or2/90 text-[clamp(0.7rem,1.2vw,0.85rem)]">
          {fr
            ? "Forever, Lomé · Depuis 2024 · 6 à 8 expositions par an"
            : "Forever, Lomé · Since 2024 · 6 to 8 exhibitions a year"}
        </p>

        <div className="grid md:grid-cols-2 gap-12 md:gap-20 mt-[clamp(48px,6vw,80px)] items-start">
          <p className="font-newsreader text-[clamp(1.15rem,1.6vw,1.4rem)] leading-relaxed text-white/90">
            {fr
              ? "La Galerie Artemis est un espace dédié à la création contemporaine africaine, situé au cœur de Lomé, dans le quartier de Forever. Fondée en 2024 par Diane HANVI, notre mission est de soutenir la scène artistique actuelle en offrant une plateforme dynamique pour les artistes émergents et confirmés, tant locaux qu’internationaux."
              : "Artemis Galerie is a space dedicated to contemporary African creation, located in the heart of Lomé, in the Forever district. Founded in 2024 by Diane HANVI, our mission is to support today’s art scene by offering a dynamic platform for emerging and established artists, both local and international."}
          </p>
          <blockquote>
            <p className="font-newsreader italic text-[clamp(1.4rem,2.2vw,2rem)] leading-snug text-white">
              {fr
                ? "Nous croyons en un art accessible, audacieux et engagé, et nous œuvrons pour tisser un lien vivant entre les œuvres, les artistes et le public."
                : "We believe in art that is accessible, bold and engaged, and we work to weave a living bond between artworks, artists and the public."}
            </p>
          </blockquote>
        </div>

        {/* Activities */}
        <div className="grid md:grid-cols-3 gap-10 md:gap-12 mt-[clamp(64px,8vw,110px)]">
          {activities.map((activity, i) => (
            <div key={activity.title}>
              <p className="font-archivo font-extrabold text-or2 text-lg">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="font-archivo font-bold uppercase tracking-tight text-xl leading-snug mt-3">
                {activity.title}
              </h3>
              <p className="mt-3 text-white/65 leading-relaxed">{activity.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Notre vision */}
      <section id="vision" className="bg-pl text-tx px-[var(--m)] py-[clamp(80px,10vw,140px)]">
        <div className="max-w-4xl mx-auto text-center">
          <p className="font-archivo font-bold uppercase tracking-[0.35em] text-or text-xs mb-6">
            {fr ? "Notre vision" : "Our vision"}
          </p>
          <p className="font-newsreader text-[clamp(1.5rem,2.8vw,2.4rem)] leading-snug">
            {fr
              ? "La galerie se veut un lieu d’échange, de réflexion et de découverte. Chaque exposition est pensée comme une expérience immersive où les disciplines se croisent. Nous accordons une place particulière aux pratiques contemporaines qui interrogent le monde, l’humain, la mémoire et les enjeux sociétaux actuels."
              : "The gallery is a place of exchange, reflection and discovery. Each exhibition is conceived as an immersive experience where disciplines meet. We give a special place to contemporary practices that question the world, humanity, memory and today’s societal issues."}
          </p>
          <p className="mt-10 font-archivo font-bold uppercase tracking-[0.3em] text-gr text-[clamp(0.7rem,1.2vw,0.85rem)]">
            {fr
              ? "Peinture · Sculpture · Performance · Art numérique"
              : "Painting · Sculpture · Performance · Digital art"}
          </p>
        </div>
      </section>
    </>
  );
}
