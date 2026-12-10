"use client"

import { siteConfig } from "@/lib/config"
import { buildWhatsAppUrl } from "@/lib/whatsapp"
import { Butterfly } from "@/components/butterfly"
import { useLanguage } from "@/components/language"

export function Footer() {
  const { t } = useLanguage()
  const whatsapp = buildWhatsAppUrl(t.whatsapp.general)

  return (
    <footer className="border-t border-ink/10 px-5 pb-28 pt-16 md:px-8 lg:px-[4vw] lg:pt-24">
      <div className="flex justify-center text-ink">
        <Butterfly className="h-10 w-10" />
      </div>
      <p className="mt-4 overflow-hidden text-center font-serif text-[clamp(4.25rem,17.5vw,15rem)] italic leading-[0.78] tracking-[-0.045em]">
        {siteConfig.name}
      </p>
      <div className="mt-10 flex flex-col items-start gap-4 border-t border-ink/10 pt-6 text-[11px] uppercase tracking-[0.18em] sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-x-6 gap-y-3">
          {siteConfig.instagramUrl ? (
            <a
              href={siteConfig.instagramUrl}
              className="link-underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              {t.nav.instagram}
            </a>
          ) : (
            <span aria-disabled="true">{t.nav.instagram}</span>
          )}
          <a href={whatsapp} className="link-underline" target="_blank" rel="noopener noreferrer">
            WhatsApp
          </a>
        </div>
        <p>{siteConfig.location}</p>
      </div>
      <p className="mt-8 text-[11px] uppercase tracking-[0.16em] text-ink/55">
        {t.footer.rights}
        <span className="px-2">·</span>
        {t.hero.collection}
      </p>
    </footer>
  )
}
