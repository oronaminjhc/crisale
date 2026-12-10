/**
 * Public contact points supplied by the brand.
 * Environment variables override these when a different account is used.
 *
 * NEXT_PUBLIC_WHATSAPP_NUMBER: country code + number, digits only.
 * NEXT_PUBLIC_INSTAGRAM_URL: full profile URL.
 */
const instagram = process.env.NEXT_PUBLIC_INSTAGRAM_URL?.trim()
const whatsapp = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() || "573107732464").replace(/\D/g, "")

export const siteConfig = {
  name: "Crisalé",
  city: "Bogotá",
  country: "Colombia",
  location: "Bogotá, Colombia",
  collectionId: "001",
  instagramUrl: instagram || "https://www.instagram.com/crisale_official/",
  whatsappNumber: whatsapp,
  whatsappUrl: `http://wa.me/${whatsapp}`,
} as const
