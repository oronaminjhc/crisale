"use client"

import { siteConfig } from "@/lib/config"
import { buildWhatsAppUrl } from "@/lib/whatsapp"
import { useLanguage } from "@/components/language"

export function SocialLinks({
  className = "flex items-center gap-7",
  linkClassName = "nav-link",
}: {
  className?: string
  linkClassName?: string
}) {
  const { t } = useLanguage()
  const whatsapp = buildWhatsAppUrl(t.whatsapp.general)

  return (
    <div className={className}>
      <a
        href={siteConfig.instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={linkClassName}
      >
        {t.nav.instagram}
      </a>
      <a
        href={whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className={linkClassName}
      >
        WhatsApp
      </a>
    </div>
  )
}
