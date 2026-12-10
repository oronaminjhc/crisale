"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import { gsap, registerGsap } from "@/lib/motion"
import { useLanguage } from "@/components/language"

const stitches = [
  {
    d: "M112 146 C124 86 158 28 176 38 C202 52 206 104 180 136 C162 156 126 158 112 146",
    stroke: "#f2efe8",
    width: 1.8,
  },
  {
    d: "M104 138 C72 112 26 102 22 132 C18 160 64 172 104 150 C112 142 110 138 104 138",
    stroke: "#bd623b",
    width: 1.9,
  },
  { d: "M158 58 L170 72", stroke: "#bd623b", width: 2.1 },
  { d: "M166 82 L178 96", stroke: "#bd623b", width: 2.1 },
  { d: "M164 108 L176 120", stroke: "#bd623b", width: 2.1 },
  { d: "M154 128 L166 140", stroke: "#bd623b", width: 2.1 },
  { d: "M106 142 L110 156", stroke: "#f2efe8", width: 1.5 },
]

export function Story() {
  const root = useRef<HTMLElement>(null)
  const { t } = useLanguage()

  useEffect(() => {
    registerGsap()
    const el = root.current
    if (!el) return

    const mm = gsap.matchMedia()
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const paths = el.querySelectorAll("[data-stitch]")
      gsap.set(paths, { strokeDashoffset: 1 })
      gsap.to(paths, {
        strokeDashoffset: 0,
        ease: "none",
        stagger: 0.08,
        scrollTrigger: {
          trigger: el,
          start: "top 65%",
          end: "bottom 55%",
          scrub: 0.7,
        },
      })
      gsap.fromTo(
        el.querySelector("[data-stitch-message]"),
        { autoAlpha: 0, y: 18 },
        {
          autoAlpha: 1,
          y: 0,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "center 60%",
            end: "bottom 70%",
            scrub: 0.6,
          },
        },
      )
    })

    return () => mm.revert()
  }, [])

  return (
    <section id="nosotros" ref={root} className="scroll-mt-20 relative bg-ink text-ivory lg:min-h-[165vh]">
      <div className="relative flex items-end overflow-hidden py-16 lg:sticky lg:top-[4.5rem] lg:min-h-[calc(100svh-4.5rem)] lg:items-center lg:py-0">
        <Image
          src="/images/hero-texture.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-ink/72" />
        <div className="relative grid w-full items-end gap-10 px-5 py-14 md:px-8 lg:grid-cols-12 lg:items-center lg:px-[4.5vw] lg:py-16">
          <div className="lg:col-span-5">
            <p className="font-serif text-xl italic text-ivory/70">{t.story.index}</p>
            <h2 className="mt-5 font-serif text-[clamp(2.8rem,4.8vw,5.2rem)] leading-[0.88] tracking-[-0.045em]">
              <span className="block">{t.story.line1}</span>
              <span className="block italic text-accent">{t.story.line2}</span>
              <span className="mt-3 block">{t.story.line3}</span>
              <span className="block">{t.story.line4}</span>
            </h2>
            <p className="mt-6 max-w-md text-[15px] leading-[1.7] text-ivory/78">{t.story.body}</p>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <svg viewBox="0 10 220 160" className="mx-auto h-auto w-full max-w-[420px]" aria-hidden="true">
              {stitches.map((stitch) => (
                <path
                  key={stitch.d}
                  data-stitch=""
                  d={stitch.d}
                  pathLength={1}
                  fill="none"
                  stroke={stitch.stroke}
                  strokeWidth={stitch.width}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              ))}
            </svg>
            <p
              data-stitch-message
              className="mt-4 text-center font-serif text-[clamp(2rem,3.4vw,3.3rem)] italic leading-none tracking-[-0.03em]"
            >
              {t.stitch.message}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
