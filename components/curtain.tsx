"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import { gsap, registerGsap } from "@/lib/motion"

export function Curtain() {
  const root = useRef<HTMLElement>(null)

  useEffect(() => {
    registerGsap()
    const el = root.current
    if (!el) return

    const mm = gsap.matchMedia()
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const cloth = el.querySelector("[data-cloth]")
      const mark = el.querySelector("[data-mark]")
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: "top 75%",
          end: "bottom 35%",
          scrub: 0.9,
        },
      })
      tl.fromTo(mark, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.25, ease: "power2.out" })
        .fromTo(
          cloth,
          { clipPath: "inset(46% 0 46% 0)" },
          { clipPath: "inset(0% 0 0% 0)", duration: 1, ease: "power2.inOut" },
          0.15,
        )
    })

    return () => mm.revert()
  }, [])

  return (
    <section ref={root} aria-hidden="true" className="relative h-[46vh] min-h-[240px] overflow-hidden bg-ivory">
      <div data-mark className="absolute left-1/2 top-1/2 w-[min(42vw,280px)] -translate-x-1/2 -translate-y-1/2">
        <Image src="/brand/logo.png" alt="" width={940} height={436} className="h-auto w-full" />
      </div>
      <div data-cloth className="absolute inset-0 bg-ink" style={{ clipPath: "inset(0% 0 0% 0)" }} />
    </section>
  )
}
