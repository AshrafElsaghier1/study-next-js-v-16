import { notFound } from "next/navigation";
import { getProduct } from "@/_lib/api";
import ProductModal from "@/components/products/ProductModal";

export default async function ProductModalPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await getProduct(id);

  if (!product) {
    notFound();
  }

  return <ProductModal product={product} />;
}
