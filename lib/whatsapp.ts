import { siteConfig } from "@/lib/config"

export function buildWhatsAppUrl(message: string): string {
  const text = encodeURIComponent(message)
  return `${siteConfig.whatsappUrl}?text=${text}`
}
