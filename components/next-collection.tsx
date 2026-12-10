"use client"

import { useLanguage } from "@/components/language"

export function NextCollection() {
  const { t } = useLanguage()

  return (
    <section id="coleccion-002" className="scroll-mt-20 border-t border-ink/10 px-5 py-20 md:px-8 md:py-28 lg:px-[4vw] lg:py-36">
      <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <p className="text-[11px] uppercase tracking-[0.22em] text-denim">{t.next.index}</p>
          <p className="mt-8 font-serif text-[clamp(4.5rem,8vw,7rem)] italic leading-none text-denim">
            {t.next.number}
          </p>
          <h2 className="mt-6 max-w-[11ch] font-serif text-[clamp(2.6rem,5vw,4.75rem)] leading-[0.9] tracking-[-0.03em]">
            <span className="block">{t.next.line1}</span>
            <span className="block italic text-accent">{t.next.line2}</span>
          </h2>
        </div>
        <div className="max-w-md lg:col-span-4 lg:col-start-9">
          <p className="text-[11px] uppercase tracking-[0.2em]">{t.next.status}</p>
          <p className="mt-5 text-sm leading-relaxed text-ink/75">{t.next.body}</p>
        </div>
      </div>
    </section>
  )
}
