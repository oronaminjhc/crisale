/**
 * Public contact points. Leave either value empty until the real
 * account exists — the site never invents a handle or a phone number.
 *
 * NEXT_PUBLIC_WHATSAPP_NUMBER: country code + number, digits only.
 * Example shape: 573001234567
 * NEXT_PUBLIC_INSTAGRAM_URL: full profile URL.
 */
export const siteConfig = {
  name: "Crisalé",
  city: "Bogotá",
  country: "Colombia",
  location: "Bogotá, Colombia",
  collectionId: "001",
  instagramUrl: process.env.NEXT_PUBLIC_INSTAGRAM_URL?.trim() ?? "",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() ?? "",
} as const
