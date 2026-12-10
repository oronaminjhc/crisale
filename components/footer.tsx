"use client"

import { siteConfig } from "@/lib/config"
import { SocialLinks } from "@/components/social-links"
import { useLanguage } from "@/components/language"

export function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="border-t border-ink/10 px-5 py-10 md:px-8 lg:px-[4vw]">
      <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <SocialLinks
          className="flex flex-wrap gap-x-6 gap-y-3"
          linkClassName="link-underline text-[11px] uppercase tracking-[0.18em]"
        />
        <p className="text-[11px] uppercase tracking-[0.18em]">{siteConfig.location}</p>
      </div>
      <p className="mt-8 text-[11px] uppercase tracking-[0.16em] text-ink/55">
        {t.footer.rights}
        <span className="px-2">·</span>
        {t.hero.collection}
      </p>
    </footer>
  )
}
