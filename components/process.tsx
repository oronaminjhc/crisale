"use client"

import { Frame } from "@/components/editorial"
import { useLanguage } from "@/components/language"

const steps = [
  {
    key: "raw",
    number: "01",
    image: "/images/process-raw.jpg",
    position: "center",
    frame: "aspect-[4/5] lg:col-span-7",
    copy: "lg:col-span-4 lg:col-start-9 lg:pb-4",
  },
  {
    key: "open",
    number: "02",
    image: "/images/process-open.jpg",
    position: "center",
    frame: "aspect-[5/4] lg:col-span-6 lg:col-start-7",
    copy: "lg:col-span-4 lg:col-start-1 lg:row-start-1 lg:self-end lg:pb-6",
  },
  {
    key: "redesign",
    number: "03",
    image: "/images/product-card.jpg",
    position: "center 35%",
    frame: "aspect-[4/5] lg:col-span-5 lg:col-start-2",
    copy: "lg:col-span-4 lg:col-start-8 lg:self-end",
  },
  {
    key: "final",
    number: "04",
    image: "/images/product-jacket.jpg",
    position: "center",
    frame: "aspect-[3/4] lg:col-span-6 lg:col-start-7",
    copy: "lg:col-span-4 lg:col-start-1 lg:row-start-1 lg:self-end lg:pb-8",
  },
] as const

export function Process() {
  const { t } = useLanguage()

  return (
    <section id="proceso" className="scroll-mt-20 px-5 py-24 md:px-8 md:py-32 lg:px-[4.5vw] lg:py-40">
      <p className="font-serif text-xl italic text-denim">{t.process.index}</p>
      <div className="mt-16 flex flex-col gap-24 lg:mt-24 lg:gap-40">
        {steps.map((step) => {
          const copy = t.process.steps[step.key]
          return (
            <article key={step.key} className="reveal grid items-end gap-7 lg:grid-cols-12 lg:gap-10">
              <Frame
                src={step.image}
                alt={copy.alt}
                sizes="(min-width: 1024px) 48vw, 100vw"
                position={step.position}
                zoom
                className={step.frame}
              />
              <div className={step.copy}>
                <p className="font-serif text-4xl italic leading-none text-denim">{step.number}</p>
                <h3 className="mt-3 font-serif text-[clamp(2rem,3vw,2.8rem)] leading-none tracking-[-0.03em]">
                  {copy.title}
                </h3>
                <p className="mt-4 max-w-sm text-[15px] leading-[1.7] text-ink/75">{copy.body}</p>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
