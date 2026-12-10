"use client"

import { useLanguage } from "@/components/language"

export function NextCollection() {
  const { t } = useLanguage()

  return (
    <section id="coleccion-002" className="scroll-mt-20 px-5 py-24 md:px-8 md:py-32 lg:px-[4.5vw] lg:py-44">
      <div className="lg:grid lg:grid-cols-12 lg:items-start">
        <p className="font-serif text-[clamp(6.5rem,16vw,13rem)] italic leading-[0.8] tracking-[-0.05em] text-denim lg:col-span-7">
          {t.next.number}
        </p>
        <div className="mt-10 max-w-md lg:col-span-4 lg:col-start-9 lg:mt-28">
          <p className="font-serif text-2xl italic">{t.next.status}</p>
          <h2 className="mt-5 font-serif text-[clamp(2.7rem,4vw,4.4rem)] leading-[0.9] tracking-[-0.04em]">
            <span className="block">{t.next.line1}</span>
            <span className="block italic text-accent">{t.next.line2}</span>
          </h2>
          <p className="mt-6 text-[15px] leading-[1.7] text-ink/75">{t.next.body}</p>
          <p className="mt-8 text-[11px] uppercase tracking-[0.2em] text-denim">{t.next.index}</p>
        </div>
      </div>
    </section>
  )
}
