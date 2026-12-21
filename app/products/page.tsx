import { Suspense } from "react";
import ProductItems from "@/components/products/ProductItems";

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <p className="p-10 text-center text-gray-500 dark:text-gray-400">
          Loading products...
        </p>
      }
    >
      <ProductItems />
    </Suspense>
  );
}
