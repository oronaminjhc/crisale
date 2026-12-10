"use client"

import { siteConfig } from "@/lib/config"
import { Logo } from "@/components/logo"
import { SocialLinks } from "@/components/social-links"
import { useLanguage } from "@/components/language"

export function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="border-t border-ink/10 px-5 pb-16 pt-16 md:px-8 lg:px-[4vw] lg:pt-24">
      <Logo className="mx-auto h-auto w-[min(78vw,30rem)]" />
      <div className="mt-8 flex flex-col items-start gap-4 border-t border-ink/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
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
