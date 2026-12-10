"use client"

import { Frame } from "@/components/editorial"
import { useLanguage } from "@/components/language"

export function Story() {
  const { t } = useLanguage()

  return (
    <section id="nosotros" className="scroll-mt-20">
      <div className="grid items-start gap-12 px-5 py-8 md:px-8 lg:grid-cols-12 lg:gap-8 lg:px-[4vw] lg:py-12">
        <div className="reveal lg:col-span-5">
          <p className="text-[11px] uppercase tracking-[0.22em] text-forest">{t.story.index}</p>
          <h2 className="mt-6 font-serif text-[clamp(2.8rem,5vw,5.1rem)] leading-[0.88] tracking-[-0.035em]">
            <span className="block">{t.story.line1}</span>
            <span className="block italic text-forest">{t.story.line2}</span>
            <span className="mt-3 block">{t.story.line3}</span>
            <span className="block">{t.story.line4}</span>
          </h2>
          <div className="mt-10 flex gap-5">
            <span aria-hidden="true" className="mt-1 hidden h-24 w-px shrink-0 bg-forest sm:block" />
            <p className="max-w-md text-[15px] leading-[1.75] text-ink/85">{t.story.body}</p>
          </div>
        </div>
        <Frame
          src="/images/story-make.jpg"
          alt={t.story.imageAlt}
          sizes="(min-width: 1024px) 46vw, 100vw"
          position="18% 55%"
          className="reveal aspect-[4/5] lg:col-span-6 lg:col-start-7"
        />
      </div>

      <div className="relative mt-16 md:mt-24">
        <Frame
          src="/images/hero-campaign.jpg"
          alt=""
          sizes="100vw"
          position="center 36%"
          className="h-[72vh] min-h-[420px]"
        />
        <div className="bg-ivory px-5 py-10 md:absolute md:bottom-8 md:left-8 md:max-w-md md:bg-ivory md:px-10 md:py-10 lg:bottom-12 lg:left-12 lg:max-w-lg">
          <p className="text-[11px] uppercase tracking-[0.22em] text-forest">{t.story.statementKicker}</p>
          <p className="mt-4 font-serif text-[clamp(1.7rem,2.4vw,2.35rem)] leading-[1.15] tracking-[-0.02em]">
            {t.story.statement}
          </p>
        </div>
      </div>
    </section>
  )
}
