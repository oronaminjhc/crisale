"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import { gsap, registerGsap } from "@/lib/motion"
import { useLanguage } from "@/components/language"

export function Hero() {
  const root = useRef<HTMLElement>(null)
  const { t } = useLanguage()
  const lines = [t.hero.line1, t.hero.line2, t.hero.line3]

  useEffect(() => {
    registerGsap()
    const el = root.current
    if (!el) return

    const mm = gsap.matchMedia()
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(el.querySelectorAll("[data-line]"), {
        yPercent: 112,
        duration: 1.05,
        ease: "power3.out",
        stagger: 0.12,
        delay: 0.08,
      })
      gsap.from(el.querySelector("[data-hero-photo]"), {
        clipPath: "inset(6% 6% 6% 6%)",
        duration: 1.25,
        ease: "power3.inOut",
      })
      gsap.to(el.querySelector("[data-hero-photo] img"), {
        yPercent: 7,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      })
    })

    return () => mm.revert()
  }, [])

  return (
    <section
      id="inicio"
      ref={root}
      className="relative h-[calc(100svh-4.5rem)] min-h-[560px] overflow-hidden bg-ink"
    >
      <div data-hero-photo className="absolute inset-0">
        <Image
          src="/images/hero-campaign.jpg"
          alt={t.hero.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_8%]"
        />
      </div>

      <div className="absolute inset-x-0 bottom-0 z-10 flex flex-col justify-end px-5 pb-8 text-ink md:px-8 md:pb-12 lg:inset-x-auto lg:bottom-6 lg:right-0 lg:w-[34vw] lg:px-[3.2vw] lg:pb-8">
        <p className="text-[11px] uppercase tracking-[0.22em]">{t.hero.index}</p>
        <h1 className="mt-4 max-w-[11ch] font-serif text-[clamp(3.15rem,4.35vw,5.35rem)] leading-[0.84] tracking-[-0.05em]">
          {lines.map((line, index) => (
            <span key={line} className="block overflow-hidden">
              <span data-line className={`block ${index === 2 ? "italic" : ""}`}>
                {line}
              </span>
            </span>
          ))}
        </h1>
        <a href="#coleccion" className="btn-line mt-7 w-fit bg-ink text-ivory">
          {t.hero.cta}
        </a>
        <p className="mt-8 text-[11px] uppercase tracking-[0.18em]">
          {t.hero.collection}
          <span className="mt-1 block">{t.hero.city}</span>
        </p>
      </div>
    </section>
  )
}
