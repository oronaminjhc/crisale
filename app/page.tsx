import { Site } from "@/components/site";
import { getProducts } from "@/lib/products";

export default function Page() {
  return <Site products={getProducts()} />;
}
