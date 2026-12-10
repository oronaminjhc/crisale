"use client"

import { useEffect, useRef } from "react"
import type { Product } from "@/lib/products"
import { Frame } from "@/components/editorial"
import { useLanguage } from "@/components/language"
import { gsap, registerGsap, ScrollTrigger } from "@/lib/motion"

export function Collection({
  products,
  onSelect,
}: {
  products: Product[]
  onSelect: (product: Product) => void
}) {
  const section = useRef<HTMLElement>(null)
  const trigger = useRef<ScrollTrigger | null>(null)
  const { locale } = useLanguage()

  useEffect(() => {
    registerGsap()
    const root = section.current
    if (!root) return

    const mm = gsap.matchMedia()
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const track = root.querySelector<HTMLElement>("[data-track]")
      const index = root.querySelector<HTMLElement>("[data-index]")
      const bar = root.querySelector<HTMLElement>("[data-progress]")
      if (!track || !bar) return

      const tween = gsap.to(track, {
        x: () => -(track.scrollWidth - track.parentElement!.clientWidth),
        ease: "none",
        scrollTrigger: {
          trigger: root,
          start: "top 4.5rem",
          end: () => `+=${Math.max(track.scrollWidth - track.parentElement!.clientWidth, window.innerHeight)}`,
          pin: true,
          scrub: 0.65,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const current = Math.round(self.progress * (products.length - 1))
            if (index) index.textContent = String(current + 1).padStart(2, "0")
            bar.style.transform = `scaleX(${self.progress})`
          },
        },
      })
      trigger.current = tween.scrollTrigger ?? null

      requestAnimationFrame(() => ScrollTrigger.refresh())

      root.querySelectorAll<HTMLElement>("[data-photo]").forEach((photo) => {
        gsap.fromTo(
          photo,
          { xPercent: 5 },
          {
            xPercent: -5,
            ease: "none",
            scrollTrigger: {
              trigger: photo.parentElement,
              containerAnimation: tween,
              start: "left right",
              end: "right left",
              scrub: true,
            },
          },
        )
      })
    })

    return () => {
      trigger.current = null
      mm.revert()
    }
  }, [products.length])

  function focusProduct(index: number) {
    const st = trigger.current
    if (!st || products.length < 2) return
    const progress = index / (products.length - 1)
    const top = st.start + (st.end - st.start) * progress
    window.scrollTo({ top, behavior: "smooth" })
  }

  return (
    <section id="coleccion" ref={section} className="scroll-mt-20 bg-ivory">
      <div className="px-5 pb-6 pt-16 md:px-8 lg:hidden">
        <GalleryIntro />
        <MobileProgress count={products.length} />
      </div>

      <div
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-16 md:px-8 lg:hidden"
        onScroll={(event) => {
          const scroller = event.currentTarget
          const progress = scroller.scrollLeft / Math.max(scroller.scrollWidth - scroller.clientWidth, 1)
          const index = scroller.parentElement?.querySelector<HTMLElement>("[data-mobile-index]")
          const bar = scroller.parentElement?.querySelector<HTMLElement>("[data-mobile-progress]")
          if (index) index.textContent = String(Math.round(progress * (products.length - 1)) + 1).padStart(2, "0")
          if (bar) bar.style.transform = `scaleX(${progress})`
        }}
      >
        {products.map((product, index) => (
          <ProductCard
            key={product.id}
            product={product}
            index={index}
            locale={locale}
            onSelect={onSelect}
            className="w-[78vw] shrink-0 snap-start sm:w-[46vw]"
          />
        ))}
      </div>

      <div className="hidden h-[calc(100svh-4.5rem)] lg:flex">
        <div className="flex w-[32%] shrink-0 flex-col justify-between px-[3.5vw] py-10">
          <GalleryIntro />
          <div>
            <p data-index className="font-serif text-5xl italic leading-none">
              01
            </p>
            <p className="mt-2 text-[11px] uppercase tracking-[0.18em] text-ink/50">
              01 — {String(products.length).padStart(2, "0")}
            </p>
            <div className="mt-4 h-px bg-ink/15">
              <span data-progress className="block h-px origin-left scale-x-0 bg-ink" />
            </div>
          </div>
        </div>
        <div className="min-w-0 flex-1 overflow-hidden">
          <div data-track className="flex h-full items-center gap-10 pr-[8vw]">
            {products.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                index={index}
                locale={locale}
                onSelect={onSelect}
                parallax
                onFocus={() => focusProduct(index)}
                className="w-[min(32vw,40vh)] shrink-0"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function GalleryIntro() {
  const { t } = useLanguage()
  return (
    <div>
      <p className="font-serif text-xl italic text-denim">{t.collection.index}</p>
      <h2 className="mt-3 max-w-[8ch] font-serif text-[clamp(3rem,4.6vw,5.4rem)] leading-[0.86] tracking-[-0.045em]">
        {t.collection.title}
      </h2>
      <p className="mt-4 max-w-[14rem] text-[15px] leading-relaxed text-ink/75">{t.collection.lede}</p>
    </div>
  )
}

function MobileProgress({ count }: { count: number }) {
  return (
    <div className="mt-8 flex items-end gap-4">
      <p data-mobile-index className="font-serif text-3xl italic leading-none">
        01
      </p>
      <div className="mb-2 h-px flex-1 bg-ink/15">
        <span data-mobile-progress className="block h-px origin-left scale-x-0 bg-ink" />
      </div>
      <p className="mb-1 text-[11px] uppercase tracking-[0.16em] text-ink/50">{String(count).padStart(2, "0")}</p>
    </div>
  )
}

function ProductCard({
  product,
  index,
  locale,
  onSelect,
  className,
  parallax = false,
  onFocus,
}: {
  product: Product
  index: number
  locale: "es" | "en"
  onSelect: (product: Product) => void
  className: string
  parallax?: boolean
  onFocus?: () => void
}) {
  const { t } = useLanguage()
  const canOrder = product.preorderEnabled

  return (
    <article className={className}>
      <Frame
        src={product.image}
        alt={product.imageAlt[locale]}
        sizes="(min-width: 1024px) 40vw, 78vw"
        position={product.objectPosition}
        zoom
        photo={parallax}
        className="aspect-[3/4]"
      />
      <p className="mt-4 font-serif text-lg italic text-denim">{String(index + 1).padStart(2, "0")}</p>
      <h3 className="mt-1 font-serif text-[clamp(1.6rem,2vw,2.2rem)] leading-none tracking-[-0.03em]">
        {product.name[locale]}
      </h3>
      <p className="mt-2 text-[13px] text-ink/65">{t.collection.status[product.status]}</p>
      <button
        type="button"
        className="text-action mt-4"
        onClick={() => onSelect(product)}
        onFocus={onFocus}
        aria-haspopup="dialog"
      >
        {canOrder ? t.collection.preorder : t.collection.interest}
      </button>
    </article>
  )
}
