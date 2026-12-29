import { ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getWhatsAppInquiryUrl(
  phone: string,
  artworkTitle: string,
  artistName: string,
  artworkUrl: string,
  lang: "fr" | "en" = "fr"
): string {
  const cleanPhone = phone.replace(/[^0-9]/g, "");
  const message =
    lang === "fr"
      ? `Bonjour, je souhaite des informations sur l’œuvre « ${artworkTitle} » de ${artistName}.\n${artworkUrl}`
      : `Hello, I would like information about “${artworkTitle}” by ${artistName}.\n${artworkUrl}`;

  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

export function getGeneralWhatsAppUrl(phone: string, lang: "fr" | "en" = "fr"): string {
  const cleanPhone = phone.replace(/[^0-9]/g, "");
  const message =
    lang === "fr"
      ? "Bonjour, je voudrais recevoir plus d’informations sur la collection de la Galerie Artémis."
      : "Hello, I would like more information about the collection of Artemis Galerie.";

  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}
