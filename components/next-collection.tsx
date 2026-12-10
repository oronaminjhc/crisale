"use client"

import Image from "next/image"
import { useLanguage } from "@/components/language"

const pieces = [
  {
    src: "/images/workwear-trousers.jpg",
    name: "trousers",
    alt: "trousersAlt",
  },
  {
    src: "/images/workwear-bag.jpg",
    name: "bag",
    alt: "bagAlt",
  },
] as const

export function NextCollection() {
  const { t } = useLanguage()

  return (
    <section id="coleccion-002" className="scroll-mt-20 bg-ivory px-5 pb-20 pt-6 md:px-8 md:pb-28 md:pt-8 lg:px-[4.5vw] lg:pb-36">
      <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-x-14">
        <div className="lg:col-span-5">
          <p className="text-[11px] uppercase tracking-[0.22em]">{t.next.index}</p>
          <p className="mt-4 font-serif text-[clamp(1.85rem,2.5vw,2.7rem)] italic leading-none tracking-[-0.03em]">
            {t.next.name}
          </p>
          <p className="mt-6 text-[11px] uppercase tracking-[0.18em] text-accent">{t.next.status}</p>
          <h2 className="mt-6 max-w-[12ch] font-serif text-[clamp(2.9rem,4.5vw,5rem)] leading-[0.88] tracking-[-0.045em]">
            {t.next.headline}
          </h2>
          <p className="mt-6 max-w-md text-[15px] leading-[1.7] text-ink/75">{t.next.body}</p>
        </div>

        <div className="grid gap-12 sm:grid-cols-2 sm:gap-8 lg:col-span-7">
          {pieces.map((piece) => (
            <figure key={piece.src}>
              <div className="relative aspect-[4/5] bg-ivory">
                <Image
                  src={piece.src}
                  alt={t.next[piece.alt]}
                  fill
                  sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 100vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-4">
                <h3 className="font-serif text-[clamp(1.7rem,2vw,2.2rem)] leading-none tracking-[-0.03em]">
                  {t.next[piece.name]}
                </h3>
                <p className="mt-2 max-w-[28ch] text-[12px] leading-relaxed text-ink/60">{t.next.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
