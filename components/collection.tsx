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

      <div className="grid grid-cols-1 gap-y-16 md:grid-cols-2 md:gap-x-8 md:gap-y-20 lg:grid-cols-12">
        {products.map((product) => {
          const canOrder = product.preorderEnabled
          const label = canOrder ? t.collection.preorder : t.collection.interest

          return (
            <article key={product.id} className={`reveal md:col-span-1 ${product.frameClass}`}>
              <Frame
                src={product.image}
                alt={product.imageAlt[locale]}
                sizes="(min-width: 1024px) 46vw, (min-width: 768px) 50vw, 100vw"
                position={product.objectPosition}
                zoom
                className={product.aspectClass}
              />
              <div className="mt-4 flex flex-col items-start gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <h3 className="font-serif text-[1.7rem] leading-[0.95] tracking-[-0.02em]">
                    {product.name[locale]}
                  </h3>
                  <p className="mt-2 text-[11px] uppercase tracking-[0.18em] text-ink/70">
                    {t.collection.status[product.status]}
                  </p>
                </div>
                <button
                  type="button"
                  className="btn-line whitespace-nowrap"
                  onClick={() => onSelect(product)}
                  aria-haspopup="dialog"
                >
                  {label}
                </button>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
