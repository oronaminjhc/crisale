"use client"

import { useCallback, useState } from "react"
import type { Product } from "@/lib/products"
import { LanguageProvider, useLanguage } from "@/components/language"
import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Collection } from "@/components/collection"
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
        <Collection products={products} onSelect={setSelected} />
        <NextCollection />
        <Story />
        <Process />
      </main>
      <Footer />
      <PreorderDialog product={selected} onClose={close} />
    </>
  )
}
