"use client"

import { Frame } from "@/components/editorial"
import { useLanguage } from "@/components/language"

export function Story() {
  const { t } = useLanguage()

  return (
    <section id="nosotros" className="scroll-mt-20">
      <div className="grid items-end gap-10 px-5 py-8 md:px-8 lg:grid-cols-12 lg:gap-x-8 lg:px-[4.5vw] lg:py-16">
        <div className="reveal lg:col-span-5 lg:pb-8">
          <p className="font-serif text-xl italic text-denim">{t.story.index}</p>
          <h2 className="mt-6 font-serif text-[clamp(3.1rem,5.4vw,6rem)] leading-[0.86] tracking-[-0.045em]">
            <span className="block">{t.story.line1}</span>
            <span className="block italic text-accent">{t.story.line2}</span>
            <span className="mt-4 block">{t.story.line3}</span>
            <span className="block">{t.story.line4}</span>
          </h2>
          <p className="mt-10 max-w-md text-[15px] leading-[1.75] text-ink/80">{t.story.body}</p>
        </div>
        <Frame
          src="/images/story-make.jpg"
          alt={t.story.imageAlt}
          sizes="(min-width: 1024px) 50vw, 100vw"
          position="18% 55%"
          className="reveal aspect-[4/5] lg:col-span-6 lg:col-start-7 lg:aspect-[3/4]"
        />
      </div>

      <div className="mt-24 lg:mt-36">
        <Frame
          src="/images/hero-campaign.jpg"
          alt=""
          sizes="100vw"
          position="center 30%"
          className="h-[78vh] min-h-[460px]"
        />
        <div className="px-5 py-16 md:px-8 lg:grid lg:grid-cols-12 lg:px-[4.5vw] lg:py-28">
          <div className="lg:col-span-6 lg:col-start-6">
            <p className="font-serif text-[clamp(1.9rem,2.8vw,2.9rem)] leading-[1.2] tracking-[-0.03em]">
              {t.story.statement}
            </p>
            <p className="mt-6 font-serif text-xl italic text-denim">{t.story.statementKicker}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
