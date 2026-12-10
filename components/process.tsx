"use client"

import { Frame } from "@/components/editorial"
import { useLanguage } from "@/components/language"

const steps = [
  {
    key: "raw",
    number: "01",
    image: "/images/process-raw.jpg",
    position: "center",
  },
  {
    key: "open",
    number: "02",
    image: "/images/process-open.jpg",
    position: "center",
  },
  {
    key: "redesign",
    number: "03",
    image: "/images/product-card.jpg",
    position: "center 35%",
  },
  {
    key: "final",
    number: "04",
    image: "/images/product-jacket.jpg",
    position: "center",
  },
] as const

export function Process() {
  const { t } = useLanguage()

  return (
    <section id="proceso" className="scroll-mt-20 px-5 py-20 md:px-8 md:py-28 lg:px-[4vw] lg:py-32">
      <p className="text-[11px] uppercase tracking-[0.22em] text-denim">{t.process.index}</p>
      <div className="mt-10 grid gap-x-8 gap-y-14 border-t border-ink/15 pt-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
        {steps.map((step) => {
          const copy = t.process.steps[step.key]
          return (
            <article key={step.key} className="reveal">
              <p className="font-serif text-5xl italic leading-none text-forest">{step.number}</p>
              <Frame
                src={step.image}
                alt={copy.alt}
                sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 100vw"
                position={step.position}
                zoom
                className="mt-5 aspect-[4/5]"
              />
              <h3 className="mt-5 font-serif text-[1.7rem] leading-none tracking-[-0.02em]">{copy.title}</h3>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink/75">{copy.body}</p>
            </article>
          )
        })}
      </div>
    </section>
  )
}
