"use client"

import { useEffect, useId, useRef, useState } from "react"
import type { Product } from "@/lib/products"
import { buildWhatsAppUrl } from "@/lib/whatsapp"
import { Frame } from "@/components/editorial"
import { useLanguage } from "@/components/language"

const MIN_QTY = 1
const MAX_QTY = 5

export function PreorderDialog({
  product,
  onClose,
}: {
  product: Product | null
  onClose: () => void
}) {
  if (!product) return null
  return <OrderForm key={product.id} product={product} onClose={onClose} />
}

function OrderForm({
  product,
  onClose,
}: {
  product: Product
  onClose: () => void
}) {
  const { locale, t } = useLanguage()
  const titleId = useId()
  const panelRef = useRef<HTMLDivElement>(null)
  const [size, setSize] = useState<string | null>(null)
  const [quantity, setQuantity] = useState(1)
  const [error, setError] = useState(false)

  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    panelRef.current?.focus()

    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose()
        return
      }
      if (event.key !== "Tab" || !panelRef.current) return
      const items = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((item) => !item.hasAttribute("disabled"))
      if (items.length === 0) return
      const first = items[0]
      const last = items[items.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener("keydown", onKey)
      previousFocus?.focus()
    }
  }, [product, onClose])

  const ordering = product.preorderEnabled
  const safeSize = size && product.sizes.includes(size) ? size : undefined
  const fields = {
    product: product.name[locale],
    size: product.hasSizes ? safeSize : undefined,
    quantity,
  }
  const message = ordering ? t.messages.preorder(fields) : t.messages.interest(fields)

  function submit() {
    if (product.hasSizes && !safeSize) {
      setError(true)
      return
    }
    window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer")
  }

  return (
    <div
      className="overlay-in fixed inset-0 z-[70] flex items-end justify-center bg-ink/50 sm:items-center sm:p-6"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className="dialog-in relative grid max-h-[100svh] w-full overflow-y-auto bg-ivory outline-none sm:max-h-[min(44rem,calc(100svh-3rem))] sm:max-w-4xl md:grid-cols-2"
      >
        <Frame
          src={product.image}
          alt={product.imageAlt[locale]}
          sizes="(min-width: 768px) 28rem, 100vw"
          position={product.objectPosition}
          className="h-64 sm:h-80 md:h-full md:min-h-[32rem]"
        />
        <div className="flex flex-col px-5 py-6 md:px-8 md:py-8">
          <div className="flex items-start justify-between gap-4">
            <p className="text-[11px] uppercase tracking-[0.2em] text-denim">
              {t.hero.collection}
            </p>
            <button type="button" onClick={onClose} className="text-[11px] uppercase tracking-[0.18em]">
              {t.modal.close}
            </button>
          </div>
          <h2 id={titleId} className="mt-6 font-serif text-[2.4rem] leading-[0.95] tracking-[-0.03em]">
            {product.name[locale]}
          </h2>
          <p className="mt-3 text-[11px] uppercase tracking-[0.18em] text-ink/70">
            {t.collection.status[product.status]}
          </p>

          {product.hasSizes ? (
            <fieldset className="mt-8">
              <legend className="text-[11px] uppercase tracking-[0.18em]">{t.modal.size}</legend>
              <div className="mt-3 grid grid-cols-5 gap-2">
                {product.sizes.map((option) => {
                  const selected = size === option
                  return (
                    <button
                      key={option}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => {
                        setSize(option)
                        setError(false)
                      }}
                      className={`h-11 border text-[12px] tracking-[0.08em] ${
                        selected ? "border-ink bg-ink text-ivory" : "border-ink/25 bg-transparent"
                      }`}
                    >
                      {option}
                    </button>
                  )
                })}
              </div>
              {error ? (
                <p className="mt-3 text-sm text-forest" role="alert">
                  {t.modal.chooseSize}
                </p>
              ) : null}
            </fieldset>
          ) : null}

          <div className="mt-8">
            <p className="text-[11px] uppercase tracking-[0.18em]">{t.modal.quantity}</p>
            <div className="mt-3 flex h-11 w-36 items-center border border-ink/25">
              <button
                type="button"
                className="h-full w-11 disabled:opacity-30"
                aria-label={t.modal.decrease}
                disabled={quantity <= MIN_QTY}
                onClick={() => setQuantity((value) => Math.max(MIN_QTY, value - 1))}
              >
                −
              </button>
              <span className="flex-1 text-center text-sm tabular-nums" aria-live="polite">
                {quantity}
              </span>
              <button
                type="button"
                className="h-full w-11 disabled:opacity-30"
                aria-label={t.modal.increase}
                disabled={quantity >= MAX_QTY}
                onClick={() => setQuantity((value) => Math.min(MAX_QTY, value + 1))}
              >
                +
              </button>
            </div>
          </div>

          <div className="mt-8 border-t border-ink/10 pt-5">
            <p className="text-[11px] uppercase tracking-[0.18em]">{t.modal.message}</p>
            <p className="mt-3 whitespace-pre-line text-[13px] leading-relaxed text-ink/80">{message}</p>
          </div>

          <button type="button" className="btn-solid mt-8" onClick={submit}>
            {ordering ? t.modal.submitPreorder : t.modal.submitInterest}
          </button>
          <p className="mt-3 text-[12px] leading-relaxed text-ink/60">
            {ordering
              ? product.status === "coming_soon"
                ? t.modal.earlyNote
                : t.modal.preorderNote
              : t.modal.interestNote}
          </p>
        </div>
      </div>
    </div>
  )
}
