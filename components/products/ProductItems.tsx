import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/app/data/products";
import { getProducts } from "@/lib/api";

const ProductItems = async () => {
  const products = await getProducts();

  if (!products.length) {
    return (
      <p className="p-10 text-center text-gray-500 dark:text-gray-400">
        No products yet.
      </p>
    );
  }
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product, index) => (
          <li key={product.id}>
            <Link
              href={`/products/${product.id}`}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:focus-visible:outline-white"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
                <Image
                  src={product.image}
                  alt={product.title}
                  width={800}
                  height={600}
 
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col gap-2 p-4">
                <h2 className="text-base font-semibold leading-snug">
                  {product.title}
                </h2>
                <p className="mt-auto text-lg font-bold text-emerald-700 dark:text-emerald-400">
                  {formatPrice(product.price)}
                </p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
};

export default ProductItems;
