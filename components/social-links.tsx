"use client"

import { siteConfig } from "@/lib/config"
import { buildWhatsAppUrl } from "@/lib/whatsapp"
import { useLanguage } from "@/components/language"

export function SocialLinks({
  className = "",
  buttonClassName = "emoji-btn",
}: {
  className?: string
  buttonClassName?: string
}) {
  const { t } = useLanguage()
  const whatsapp = buildWhatsAppUrl(t.whatsapp.general)

  return (
    <div className={`flex items-center gap-1 ${className}`}>
      <a
        href={siteConfig.instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t.nav.instagram}
        title={t.nav.instagram}
        className={buttonClassName}
      >
        <span aria-hidden="true">📸</span>
      </a>
      <a
        href={whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t.whatsapp.label}
        title={t.whatsapp.label}
        className={buttonClassName}
      >
        <span aria-hidden="true">💬</span>
      </a>
    </div>
  )
}
