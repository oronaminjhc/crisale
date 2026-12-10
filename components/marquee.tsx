"use client"

import { useEffect, useRef } from "react"
import { gsap, registerGsap, ScrollTrigger } from "@/lib/motion"
import { useLanguage } from "@/components/language"

const phrases = [
  { text: "Una nueva vida", italic: false },
  { text: "Denim reimagined", italic: true },
  { text: "Crisalé", italic: false },
]

function PhraseRow() {
  return (
    <div className="flex shrink-0 items-center pr-[0.2em]">
      {phrases.map((phrase) => (
        <span key={phrase.text} className="flex items-center">
          <span
            className={`whitespace-nowrap px-[0.35em] font-serif text-[clamp(1.15rem,1.7vw,1.55rem)] uppercase leading-none tracking-[0.04em] ${
              phrase.italic ? "italic" : ""
            }`}
          >
            {phrase.text}
          </span>
          <span aria-hidden="true" className="font-serif text-[clamp(0.95rem,1.3vw,1.2rem)] italic leading-none">
            —
          </span>
        </span>
      ))}
    </div>
  )
}

export function Marquee() {
  const track = useRef<HTMLDivElement>(null)
  const { t } = useLanguage()

  useEffect(() => {
    registerGsap()
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const el = track.current
    if (!el || reduce) return

    const shift = gsap.to(el, {
      xPercent: -50,
      duration: 38,
      ease: "none",
      repeat: -1,
    })
    const trigger = ScrollTrigger.create({
      trigger: el,
      start: "top bottom",
      end: "bottom top",
      onUpdate: (self) => {
        const velocity = self.getVelocity() / 1400
        const next = velocity === 0 ? 1 : Math.sign(velocity) * (1 + Math.min(Math.abs(velocity), 1.8))
        gsap.to(shift, { timeScale: next, duration: 0.45, overwrite: "auto" })
      },
    })

    return () => {
      trigger.kill()
      shift.kill()
    }
  }, [])

  return (
    <section aria-label={t.marquee.label} className="relative overflow-hidden bg-ink py-3 text-ivory md:py-3.5">
      <div className="hidden px-5 motion-reduce:block md:px-8">
        <p className="font-serif text-[clamp(1.15rem,1.7vw,1.55rem)] uppercase leading-none tracking-[0.04em]">
          Una nueva vida
          <span className="italic"> — Denim reimagined — </span>
          Crisalé
        </p>
      </div>
      <div className="overflow-hidden motion-reduce:hidden">
        <div ref={track} className="flex w-max items-center">
          <PhraseRow />
          <div aria-hidden="true" className="flex shrink-0">
            <PhraseRow />
          </div>
        </div>
      </div>
    </section>
  )
}
