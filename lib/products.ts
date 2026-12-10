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
    aspectClass: "aspect-[4/5]",
    frameClass: "",
    name: {
      es: "Chaqueta de denim",
      en: "Denim jacket",
    },
    imageAlt: {
      es: "Chaqueta de denim bicolor, en percha, de la Colección 001.",
      en: "Two-tone denim jacket on a hanger, Collection 001.",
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
    objectPosition: "center",
    aspectClass: "aspect-[4/5]",
    frameClass: "",
    name: {
      es: "Bolso de denim reciclado",
      en: "Recycled denim bag",
    },
    imageAlt: {
      es: "Bolso hecho de un jean, con asa de eslabones de denim.",
      en: "Bag made from a pair of jeans, with a linked denim strap.",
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
    objectPosition: "center",
    aspectClass: "aspect-[4/5]",
    frameClass: "",
    name: {
      es: "Billetera de denim",
      en: "Denim wallet",
    },
    imageAlt: {
      es: "Billetera de denim en dos lavados, con la mariposa de Crisalé.",
      en: "Two-wash denim wallet with the Crisalé butterfly.",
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
    objectPosition: "center",
    aspectClass: "aspect-[4/5]",
    frameClass: "",
    name: {
      es: "Tarjetero de denim",
      en: "Denim cardholder",
    },
    imageAlt: {
      es: "Tarjetero de denim en dos lavados, con tarjetas y la mariposa de Crisalé.",
      en: "Two-wash denim cardholder with cards and the Crisalé butterfly.",
    },
  },
]

export function getProducts(): Product[] {
  return products
}
