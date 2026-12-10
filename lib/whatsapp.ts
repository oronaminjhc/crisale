import { siteConfig } from "@/lib/config"

export function buildWhatsAppUrl(message: string): string {
  const text = encodeURIComponent(message)
  const digits = siteConfig.whatsappNumber.replace(/\D/g, "")

  if (digits) {
    return `https://wa.me/${digits}?text=${text}`
  }

  return `https://api.whatsapp.com/send?text=${text}`
}
