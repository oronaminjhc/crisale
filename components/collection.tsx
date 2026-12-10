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
  const [lead, ...rest] = products

  return (
    <section id="coleccion" className="scroll-mt-20 px-5 py-24 md:px-8 md:py-32 lg:px-[4.5vw] lg:py-40">
      <div className="lg:grid lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <p className="font-serif text-xl italic text-denim">{t.collection.index}</p>
          <h2 className="mt-4 max-w-[8ch] font-serif text-[clamp(3.6rem,7vw,7.4rem)] leading-[0.84] tracking-[-0.05em]">
            {t.collection.title}
          </h2>
        </div>
        <p className="mt-6 max-w-[14rem] font-serif text-[1.65rem] italic leading-[1.15] text-denim lg:col-span-4 lg:col-start-9 lg:mt-0">
          {t.collection.lede}
        </p>
      </div>

      {lead ? (
        <div className="mt-16 grid grid-cols-12 items-start gap-x-4 gap-y-16 lg:mt-28 lg:gap-x-10">
          <ProductPiece
            product={lead}
            locale={locale}
            onSelect={onSelect}
            frameClass="aspect-[3/4] lg:aspect-[4/5]"
            nameClass="text-[clamp(1.8rem,2.4vw,2.6rem)]"
            className="col-span-12 lg:col-span-7"
          />
          <div className="col-span-12 grid grid-cols-12 items-start gap-x-4 gap-y-16 lg:col-span-4 lg:col-start-9 lg:mt-36 lg:grid-cols-1 lg:gap-y-24">
            {rest.map((product, index) => (
              <ProductPiece
                key={product.id}
                product={product}
                locale={locale}
                onSelect={onSelect}
                frameClass="aspect-[4/5]"
                nameClass="text-[clamp(1.35rem,1.6vw,1.85rem)]"
                className={index === 0 ? "col-span-7 lg:col-span-1" : "col-span-5 col-start-8 mt-10 lg:col-span-1 lg:mt-0"}
              />
            ))}
          </div>
        </div>
      ) : null}
    </section>
  )
}

function ProductPiece({
  product,
  locale,
  onSelect,
  frameClass,
  nameClass,
  className,
}: {
  product: Product
  locale: "es" | "en"
  onSelect: (product: Product) => void
  frameClass: string
  nameClass: string
  className: string
}) {
  const { t } = useLanguage()
  const canOrder = product.preorderEnabled

  return (
    <article className={`reveal min-w-0 ${className}`}>
      <Frame
        src={product.image}
        alt={product.imageAlt[locale]}
        sizes="(min-width: 1024px) 50vw, 80vw"
        position={product.objectPosition}
        zoom
        className={frameClass}
      />
      <h3 className={`mt-5 font-serif leading-[1.02] tracking-[-0.03em] ${nameClass}`}>
        {product.name[locale]}
      </h3>
      <p className="mt-2 text-[13px] text-ink/65">{t.collection.status[product.status]}</p>
      <button
        type="button"
        className="text-action mt-4"
        onClick={() => onSelect(product)}
        aria-haspopup="dialog"
      >
        {canOrder ? t.collection.preorder : t.collection.interest}
      </button>
    </article>
  )
}
