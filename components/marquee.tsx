"use client"

import { useEffect, useRef, useState } from "react"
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
            className={`whitespace-nowrap px-[0.28em] font-serif text-[clamp(4rem,11vw,9rem)] uppercase leading-[0.82] tracking-[-0.05em] ${
              phrase.italic ? "italic" : ""
            }`}
          >
            {phrase.text}
          </span>
          <span aria-hidden="true" className="font-serif text-[clamp(2.4rem,6vw,5rem)] italic leading-none">
            —
          </span>
        </span>
      ))}
    </div>
  )
}

export function Marquee() {
  const track = useRef<HTMLDivElement>(null)
  const tween = useRef<gsap.core.Tween | null>(null)
  const [paused, setPaused] = useState(false)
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
    tween.current = shift

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: "top bottom",
      end: "bottom top",
      onUpdate: (self) => {
        if (shift.paused()) return
        const velocity = self.getVelocity() / 1400
        const next = velocity === 0 ? 1 : Math.sign(velocity) * (1 + Math.min(Math.abs(velocity), 1.8))
        gsap.to(shift, { timeScale: next, duration: 0.45, overwrite: "auto" })
      },
    })

    return () => {
      trigger.kill()
      shift.kill()
      tween.current = null
    }
  }, [])

  function toggle() {
    const shift = tween.current
    if (!shift) return
    if (shift.paused()) {
      shift.play()
      setPaused(false)
    } else {
      shift.pause()
      setPaused(true)
    }
  }

  return (
    <section aria-label={t.marquee.label} className="relative overflow-hidden bg-ink py-8 text-ivory md:py-12">
      <div className="hidden px-5 motion-reduce:block md:px-8">
        <p className="font-serif text-[clamp(2.6rem,8vw,4.5rem)] uppercase leading-[0.9] tracking-[-0.04em]">
          Una nueva vida
          <span className="mt-1 block italic">Denim reimagined</span>
          <span className="mt-1 block">Crisalé</span>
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
      <button
        type="button"
        onClick={toggle}
        aria-pressed={paused}
        className="absolute right-5 top-4 text-[11px] uppercase tracking-[0.18em] text-ivory/80 motion-reduce:hidden md:right-8"
      >
        {paused ? t.marquee.play : t.marquee.pause}
      </button>
    </section>
  )
}
