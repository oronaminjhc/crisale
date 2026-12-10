"use client"

import { useEffect, useRef } from "react"
import { Frame } from "@/components/editorial"
import { useLanguage } from "@/components/language"
import { gsap, registerGsap, ScrollTrigger } from "@/lib/motion"

const steps = [
  { key: "raw", number: "01", image: "/images/process-raw.jpg", position: "center" },
  { key: "open", number: "02", image: "/images/process-open.jpg", position: "center" },
  { key: "redesign", number: "03", image: "/images/story-make.jpg", position: "18% 55%" },
  { key: "final", number: "04", image: "/images/product-jacket.jpg", position: "center 40%" },
] as const

export function Process() {
  const root = useRef<HTMLElement>(null)
  const { t } = useLanguage()

  useEffect(() => {
    registerGsap()
    const el = root.current
    if (!el) return

    const mm = gsap.matchMedia()
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const photos = gsap.utils.toArray<HTMLElement>("[data-process-photo]", el)
      const thread = el.querySelector<HTMLElement>("[data-thread]")
      gsap.set(photos, { autoAlpha: 0 })
      gsap.set(photos[0], { autoAlpha: 1 })

      el.querySelectorAll<HTMLElement>("[data-step]").forEach((step, index) => {
        ScrollTrigger.create({
          trigger: step,
          start: "top 55%",
          end: "bottom 45%",
          onToggle: (self) => {
            if (!self.isActive) return
            photos.forEach((photo, photoIndex) => {
              gsap.to(photo, {
                autoAlpha: photoIndex === index ? 1 : 0,
                duration: 0.45,
                ease: "power2.out",
                overwrite: "auto",
              })
            })
          },
        })
      })

      if (thread) {
        gsap.fromTo(
          thread,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top 70%",
              end: "bottom 80%",
              scrub: true,
            },
          },
        )
      }
    })

    return () => mm.revert()
  }, [])

  return (
    <section id="proceso" ref={root} className="scroll-mt-20 bg-ivory">
      <div className="px-5 pt-16 md:px-8 lg:px-[4.5vw] lg:pt-20">
        <p className="font-serif text-xl italic text-denim">{t.process.index}</p>
      </div>
      <div className="lg:grid lg:grid-cols-2">
        <div className="relative hidden lg:block">
          <div className="sticky top-[4.5rem] h-[calc(100svh-4.5rem)]">
            {steps.map((step, index) => (
              <div
                key={step.key}
                data-process-photo
                className={`absolute inset-0 ${index === 0 ? "" : "opacity-0"}`}
              >
                <Frame
                  src={step.image}
                  alt=""
                  sizes="50vw"
                  position={step.position}
                  className="h-full"
                />
              </div>
            ))}
          </div>
        </div>
        <div className="relative px-5 md:px-8 lg:px-[6vw]">
          <span
            data-thread
            aria-hidden="true"
            className="absolute bottom-16 left-5 top-8 hidden w-px origin-top bg-accent lg:block"
          />
          {steps.map((step) => {
            const copy = t.process.steps[step.key]
            return (
              <article key={step.key} data-step className="py-12 lg:flex lg:min-h-[calc(100svh-4.5rem)] lg:flex-col lg:justify-center lg:py-20 lg:pl-10">
                <Frame
                  src={step.image}
                  alt={copy.alt}
                  sizes="100vw"
                  position={step.position}
                  className="mb-6 aspect-[4/5] lg:hidden"
                />
                <p className="font-serif text-4xl italic leading-none text-denim">{step.number}</p>
                <h3 className="mt-3 font-serif text-[clamp(2.2rem,3vw,3.2rem)] leading-none tracking-[-0.03em]">
                  {copy.title}
                </h3>
                <p className="mt-4 max-w-md text-[15px] leading-[1.7] text-ink/75">{copy.body}</p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
