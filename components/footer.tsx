"use client"

import { siteConfig } from "@/lib/config"
import { SocialLinks } from "@/components/social-links"
import { useLanguage } from "@/components/language"

export function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="bg-ink px-5 py-16 text-ivory md:px-8 lg:px-[4.5vw] lg:py-20">
      <p className="font-serif text-[clamp(4.6rem,18vw,13rem)] leading-[0.78] tracking-[-0.055em]">
        Crisalé
      </p>
      <div className="mt-10 flex flex-col items-start gap-6 sm:flex-row sm:items-end sm:justify-between">
        <SocialLinks
          className="flex flex-wrap gap-x-8 gap-y-3"
          linkClassName="link-underline text-[11px] uppercase tracking-[0.18em]"
        />
        <p className="text-[11px] uppercase tracking-[0.18em] text-ivory/70">
          {siteConfig.location}
          <span className="px-2">·</span>
          {t.footer.rights}
        </p>
      </div>
    </footer>
  )
}
