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
      gsap.from(el.querySelector("[data-hero-texture]"), {
        y: 48,
        autoAlpha: 0,
        duration: 1.1,
        ease: "power3.out",
        delay: 0.35,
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
      gsap.to(el.querySelector("[data-hero-texture]"), {
        yPercent: -14,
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
          alt={t.story.statementAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_18%]"
        />
      </div>

      <div
        data-hero-texture
        className="absolute bottom-[6%] right-[3.5vw] z-10 hidden h-[28vh] w-[18vw] min-w-[160px] max-w-[260px] lg:block"
      >
        <Image
          src="/images/hero-texture.jpg"
          alt=""
          fill
          sizes="22vw"
          className="object-cover"
        />
      </div>

      <div className="absolute inset-x-0 bottom-0 z-10 flex flex-col justify-end px-5 pb-8 text-ivory md:px-8 md:pb-12 lg:inset-x-auto lg:left-0 lg:w-[36vw] lg:px-[3.2vw] lg:pb-12">
        <p className="text-[11px] uppercase tracking-[0.22em] text-ivory/80">{t.hero.index}</p>
        <h1 className="mt-4 max-w-[11ch] font-serif text-[clamp(3.15rem,4.35vw,5.35rem)] leading-[0.84] tracking-[-0.05em]">
          {lines.map((line, index) => (
            <span key={line} className="block overflow-hidden">
              <span data-line className={`block ${index === 2 ? "italic" : ""}`}>
                {line}
              </span>
            </span>
          ))}
        </h1>
        <a href="#coleccion" className="text-action mt-7 text-ivory">
          {t.hero.cta}
        </a>
        <p className="mt-8 text-[11px] uppercase tracking-[0.18em] text-ivory/75">
          {t.hero.collection}
          <span className="mt-1 block">{t.hero.city}</span>
        </p>
      </div>
    </section>
  )
}
