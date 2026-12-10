"use client"

import { useEffect, useRef } from "react"
import { gsap, registerGsap, ScrollTrigger } from "@/lib/motion"

const seam =
  "M -40 204 C 150 196, 320 214, 470 202 C 500 204, 516 210, 530 213 M 530 213 L 533.8 204 L 544.1 193.8 L 571 184.8 L 601.7 188.6 L 635 201.4 L 664.4 216.8 L 687.4 234.7 L 713 262.9 L 738.6 302.6 L 691.3 310.2 L 624.7 335.8 L 600.4 334.6 L 587.6 325.6 L 581.2 314.1 L 576.1 293.6 L 554.3 270.6 L 539 248.8 L 530 228.3 L 530 213 M 681 205.3 L 688.7 165.6 L 702.8 125.9 L 716.9 100.3 L 737.4 77.3 L 765.5 56.8 L 801.4 41.4 L 823.1 40.2 L 841 50.4 L 848.7 67 L 850 95.2 L 834.6 154.1 L 786 252.6 L 766.8 283.4 L 747.6 303.8 L 716.9 253.9 L 683.6 219.4 L 681 205.3 M 706.3 133.3 L 727.5 114.7 M 740.8 100.2 L 764.6 85.1 M 783 71 L 810.8 75.8 M 821 90.9 L 825.2 118.7 M 813.9 145.8 L 805.4 172.6 M 795 196.7 L 784.7 222.9 M 775.9 244.7 L 765.4 270.8 M 850 95.2 C 930 115.2, 1070 165.2, 1230 215.2 C 1350 255.2, 1470 295.2, 1480 360"

export function Seam() {
  const root = useRef<HTMLElement>(null)

  useEffect(() => {
    registerGsap()
    const el = root.current
    if (!el) return

    const reveal = el.querySelector<SVGRectElement>("[data-reveal]")
    if (!reveal) return

    const mm = gsap.matchMedia()
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.set(reveal, { attr: { width: 0 } })
      gsap.to(reveal, {
        attr: { width: 1500 },
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top bottom",
          end: "center 58%",
          scrub: 0.45,
        },
      })
      requestAnimationFrame(() => ScrollTrigger.refresh())
    })

    return () => mm.revert()
  }, [])

  return (
    <section ref={root} aria-hidden="true" className="bg-ivory">
      <div className="h-[210px] overflow-hidden sm:h-[260px] lg:h-auto">
        <svg
          viewBox="0 0 1440 390"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full lg:h-auto"
        >
          <defs>
            <clipPath id="crisale-seam">
              <rect data-reveal="" x="0" y="0" width="1500" height="390" />
            </clipPath>
          </defs>
          <g clipPath="url(#crisale-seam)">
            <path
              d={seam}
              fill="none"
              stroke="#BD623B"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="7 6"
            />
          </g>
        </svg>
      </div>
    </section>
  )
}
