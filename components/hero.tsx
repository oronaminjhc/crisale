"use client"

import { CropMarks, Frame } from "@/components/editorial"
import { useLanguage } from "@/components/language"

export function Hero() {
  const { t } = useLanguage()

  return (
    <section
      id="inicio"
      className="lg:grid lg:h-[calc(100svh-4.5rem)] lg:min-h-[680px] lg:grid-cols-12"
    >
      <div className="relative hidden min-h-0 lg:col-span-5 lg:block">
        <div className="absolute inset-0">
          <Frame
            src="/images/hero-texture.jpg"
            alt=""
            sizes="42vw"
            position="center"
            priority
            settle
            className="h-full w-full"
          />
        </div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-ink/55" />
        <div className="absolute inset-0 z-10 flex flex-col justify-between p-8 text-ivory xl:p-11">
          <div className="max-w-[17rem]">
            <p className="text-[11px] uppercase tracking-[0.22em]">{t.hero.index}</p>
            <p className="hero-copy mt-5 text-[13px] leading-[1.55]">{t.hero.manifesto}</p>
          </div>
          <h1 className="font-serif text-[clamp(2.9rem,3.55vw,4.9rem)] leading-[0.86] tracking-[-0.035em]">
            <span className="block">{t.hero.line1}</span>
            <span className="block">{t.hero.line2}</span>
            <span className="block italic">{t.hero.line3}</span>
          </h1>
        </div>
      </div>

      <div className="relative h-[calc(100svh-4.5rem)] min-h-[560px] lg:col-span-7 lg:h-full lg:min-h-0">
        <div className="absolute inset-0">
          <Frame
            src="/images/hero-campaign.jpg"
            alt={t.story.statementAlt}
            sizes="(min-width: 1024px) 58vw, 100vw"
            position="center top"
            priority
            settle
            className="h-full w-full"
          />
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-ink/70 via-ink/25 to-transparent lg:h-2/5 lg:from-ink/55" />
        <CropMarks />
        <div className="absolute inset-x-0 bottom-0 z-10 hidden items-end justify-between gap-6 p-8 text-ivory lg:flex xl:p-10">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em]">{t.hero.collection}</p>
            <p className="mt-2 text-[11px] uppercase tracking-[0.2em]">{t.hero.city}</p>
          </div>
          <a href="#coleccion" className="link-underline pb-0.5 text-[11px] uppercase tracking-[0.18em]">
            {t.hero.cta}
          </a>
        </div>
        <div className="absolute inset-x-0 bottom-0 z-10 p-5 pb-24 text-ivory md:p-8 md:pb-24 lg:hidden">
          <p className="text-[11px] uppercase tracking-[0.22em]">{t.hero.index}</p>
          <h1 className="mt-4 font-serif text-[clamp(2.75rem,12vw,5rem)] leading-[0.86] tracking-[-0.035em]">
            <span className="block">{t.hero.line1}</span>
            <span className="block">{t.hero.line2}</span>
            <span className="block italic">{t.hero.line3}</span>
          </h1>
          <div className="mt-6 flex items-end justify-between gap-4">
            <p className="text-[11px] uppercase leading-relaxed tracking-[0.16em]">
              {t.hero.collection}
              <span className="mt-1 block">{t.hero.city}</span>
            </p>
            <a href="#coleccion" className="link-underline pb-0.5 text-[11px] uppercase tracking-[0.16em]">
              {t.hero.cta}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
