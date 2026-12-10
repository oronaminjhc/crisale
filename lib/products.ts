import type { Locale } from "@/lib/dictionary"

export type ProductStatus = "preorder" | "coming_soon"

/**
 * Catalog boundary for the storefront.
 *
 * getProducts() is the only read the page needs. A later Supabase
 * integration can replace this function with a query and keep the
 * Product shape stable for the components.
 *
 * Suggested table `products`:
 * id, slug, collection, status, preorder_enabled, has_sizes, sizes,
 * image_path, object_position, name_es, name_en, alt_es, alt_en
 *
 * Images under /public/images are replaceable reference photographs.
 * Swap the files, or point `image` at new paths, when the real
 * campaign and product shots exist. Do not add prices, stock counts,
 * or delivery dates here until they are real.
 */
export type Product = {
  id: string
  slug: string
  collection: string
  status: ProductStatus
  /** Opens the pre-order flow even when status is coming_soon. */
  preorderEnabled: boolean
  hasSizes: boolean
  sizes: string[]
  image: string
  objectPosition: string
  aspectClass: string
  frameClass: string
  name: Record<Locale, string>
  imageAlt: Record<Locale, string>
}

const products: Product[] = [
  {
    id: "chaqueta-denim",
    slug: "chaqueta-de-denim",
    collection: "001",
    status: "preorder",
    preorderEnabled: true,
    hasSizes: true,
    sizes: ["XS", "S", "M", "L", "XL"],
    image: "/images/product-jacket.jpg",
    objectPosition: "center",
    aspectClass: "aspect-[5/4]",
    frameClass: "lg:col-span-7",
    name: {
      es: "Chaqueta de denim",
      en: "Denim jacket",
    },
    imageAlt: {
      es: "Chaqueta de denim, imagen de referencia de la Colección 001.",
      en: "Denim jacket, reference image for Collection 001.",
    },
  },
  {
    id: "bolso-denim",
    slug: "bolso-de-denim-reciclado",
    collection: "001",
    status: "preorder",
    preorderEnabled: true,
    hasSizes: false,
    sizes: [],
    image: "/images/product-bag.jpg",
    objectPosition: "center 55%",
    aspectClass: "aspect-[4/5]",
    frameClass: "lg:col-span-4 lg:col-start-9 lg:mt-[18vh]",
    name: {
      es: "Bolso de denim reciclado",
      en: "Recycled denim bag",
    },
    imageAlt: {
      es: "Capas de denim azul, imagen de referencia del bolso hasta la fotografía de producto.",
      en: "Layers of blue denim, reference image for the bag until product photography exists.",
    },
  },
  {
    id: "billetera-denim",
    slug: "billetera-de-denim",
    collection: "001",
    status: "coming_soon",
    preorderEnabled: false,
    hasSizes: false,
    sizes: [],
    image: "/images/product-wallet.jpg",
    objectPosition: "center 45%",
    aspectClass: "aspect-square",
    frameClass: "lg:col-span-4 lg:col-start-2",
    name: {
      es: "Billetera de denim",
      en: "Denim wallet",
    },
    imageAlt: {
      es: "Bolsillos de denim apilados, imagen de referencia de la billetera.",
      en: "Stacked denim pockets, reference image for the wallet.",
    },
  },
  {
    id: "tarjetero-denim",
    slug: "tarjetero-de-denim",
    collection: "001",
    status: "coming_soon",
    preorderEnabled: false,
    hasSizes: false,
    sizes: [],
    image: "/images/product-card.jpg",
    objectPosition: "center 40%",
    aspectClass: "aspect-[3/4]",
    frameClass: "lg:col-span-5 lg:col-start-8 lg:-mt-24",
    name: {
      es: "Tarjetero de denim",
      en: "Denim cardholder",
    },
    imageAlt: {
      es: "Costura en denim claro, imagen de referencia del tarjetero.",
      en: "Stitching on light denim, reference image for the cardholder.",
    },
  },
]

export function getProducts(): Product[] {
  return products
}
