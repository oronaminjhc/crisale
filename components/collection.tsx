"use client"

import type { Product } from "@/lib/products"
import { Frame } from "@/components/editorial"
import { useLanguage } from "@/components/language"

export function Collection({
  products,
  onSelect,
}: {
  products: Product[]
  onSelect: (product: Product) => void
}) {
  const { locale, t } = useLanguage()

  return (
    <section id="coleccion" className="scroll-mt-20 px-5 py-20 md:px-8 md:py-28 lg:px-[4vw] lg:py-32">
      <div className="mb-14 flex flex-col gap-5 md:mb-20 md:flex-row md:items-end md:justify-between lg:mb-24">
        <div>
          <p className="text-[11px] uppercase tracking-[0.22em] text-denim">{t.collection.index}</p>
          <h2 className="mt-3 font-serif text-[clamp(2.4rem,4vw,3.75rem)] leading-none tracking-[-0.03em]">
            {t.collection.title}
          </h2>
        </div>
        <p className="max-w-[16rem] text-sm leading-relaxed text-ink/75 md:text-right">{t.collection.lede}</p>
      </div>

      <div className="grid grid-cols-3 items-start gap-x-3 gap-y-8 sm:gap-x-6 lg:gap-x-8">
        {products.map((product) => {
          const canOrder = product.preorderEnabled
          const label = canOrder ? t.collection.preorder : t.collection.interest

          return (
            <article key={product.id} className="reveal flex h-full min-w-0 flex-col">
              <Frame
                src={product.image}
                alt={product.imageAlt[locale]}
                sizes="(min-width: 1024px) 30vw, 33vw"
                position={product.objectPosition}
                zoom
                className={product.aspectClass}
              />
              <div className="mt-3 flex flex-1 flex-col sm:mt-4">
                <h3 className="font-serif text-[0.95rem] leading-[1.05] tracking-[-0.02em] sm:text-[1.35rem] lg:text-[1.7rem]">
                  {product.name[locale]}
                </h3>
                <p className="mt-2 text-[10px] uppercase tracking-[0.14em] text-ink/70 sm:text-[11px] sm:tracking-[0.18em]">
                  {t.collection.status[product.status]}
                </p>
                <div className="mt-auto pt-4">
                  <button
                    type="button"
                    className="btn-line product-action"
                    onClick={() => onSelect(product)}
                    aria-haspopup="dialog"
                  >
                    {label}
                  </button>
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
