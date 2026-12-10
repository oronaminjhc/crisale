"use client"

import { useCallback, useState } from "react"
import type { Product } from "@/lib/products"
import { LanguageProvider, useLanguage } from "@/components/language"
import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Marquee } from "@/components/marquee"
import { Collection } from "@/components/collection"
import { Seam } from "@/components/seam"
import { NextCollection } from "@/components/next-collection"
import { Story } from "@/components/story"
import { Process } from "@/components/process"
import { Footer } from "@/components/footer"
import { PreorderDialog } from "@/components/preorder-dialog"

export function Site({ products }: { products: Product[] }) {
  return (
    <LanguageProvider>
      <Storefront products={products} />
    </LanguageProvider>
  )
}

function Storefront({ products }: { products: Product[] }) {
  const { t } = useLanguage()
  const [selected, setSelected] = useState<Product | null>(null)
  const close = useCallback(() => setSelected(null), [])

  return (
    <>
      <a href="#contenido" className="skip-link">
        {t.skip}
      </a>
      <Header />
      <main id="contenido">
        <Hero />
        <Marquee />
        <Collection products={products} onSelect={setSelected} />
        <Seam />
        <NextCollection />
        <Story />
        <Process />
      </main>
      <Footer />
      <PreorderDialog product={selected} onClose={close} />
    </>
  )
}
