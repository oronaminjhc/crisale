"use client"

import { Frame } from "@/components/editorial"
import { useLanguage } from "@/components/language"

export function Hero() {
  const { t } = useLanguage()

  return (
    <section
      id="inicio"
      className="lg:grid lg:min-h-[calc(100svh-4.5rem)] lg:grid-cols-12"
    >
      <div className="relative h-[82svh] min-h-[560px] lg:col-span-7 lg:col-start-6 lg:row-start-1 lg:h-auto lg:min-h-full">
        <Frame
          src="/images/hero-campaign.jpg"
          alt={t.story.statementAlt}
          sizes="(min-width: 1024px) 58vw, 100vw"
          position="center top"
          priority
          settle
          className="h-full w-full lg:absolute lg:inset-0"
        />
      </div>

      <div className="flex flex-col justify-end px-5 py-14 md:px-8 lg:col-span-5 lg:col-start-1 lg:row-start-1 lg:px-[4.5vw] lg:py-16 xl:py-20">
        <p className="text-[11px] uppercase tracking-[0.22em] text-denim">{t.hero.index}</p>
        <h1 className="mt-6 font-serif text-[clamp(3.5rem,5.1vw,6.15rem)] leading-[0.84] tracking-[-0.045em]">
          <span className="block">{t.hero.line1}</span>
          <span className="block">{t.hero.line2}</span>
          <span className="block italic">{t.hero.line3}</span>
        </h1>
        <p className="mt-8 max-w-[18rem] text-[15px] leading-[1.7] text-ink/80">{t.hero.manifesto}</p>
        <a href="#coleccion" className="text-action mt-8">
          {t.hero.cta}
        </a>
        <p className="mt-14 text-[11px] uppercase tracking-[0.18em] text-ink/60 lg:mt-20">
          {t.hero.collection}
          <span className="mt-1 block">{t.hero.city}</span>
        </p>
      </div>
    </section>
  )
}
