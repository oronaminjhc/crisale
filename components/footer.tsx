"use client"

import { siteConfig } from "@/lib/config"
import { SocialLinks } from "@/components/social-links"
import { useLanguage } from "@/components/language"

export function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="px-5 py-24 md:px-8 lg:px-[4.5vw] lg:py-32">
      <p className="font-serif text-[clamp(3.4rem,8vw,7.5rem)] leading-[0.86] tracking-[-0.045em]">
        {siteConfig.location}
      </p>
      <div className="mt-12 flex flex-col items-start gap-6 sm:flex-row sm:items-end sm:justify-between">
        <SocialLinks
          className="flex flex-wrap gap-x-8 gap-y-3"
          linkClassName="link-underline text-[11px] uppercase tracking-[0.18em]"
        />
        <p className="text-[11px] uppercase tracking-[0.18em] text-ink/55">
          {t.footer.rights}
          <span className="px-2">·</span>
          {t.hero.collection}
        </p>
      </div>
    </footer>
  )
}
