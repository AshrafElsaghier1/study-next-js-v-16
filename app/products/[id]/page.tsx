import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatPrice } from "@/app/data/products";
import { getProduct } from "@/lib/api";

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await getProduct(id);
  if (!product) {
    notFound();
  }

  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/products"
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
      >
        <span aria-hidden="true">←</span>
        رجوع لكل المنتجات
      </Link>

      <article className="mt-6 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="relative aspect-[4/3] w-full bg-slate-100 dark:bg-slate-800">
          <Image
            src={product.image}
            alt={product.title}
            width={800}
            height={600}
            priority
            className="h-full w-full object-cover"
          />
        </div>

        <div className="flex flex-col gap-4 p-6 sm:p-8">
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            {product.title}
          </h1>
          <p className="text-2xl font-bold text-emerald-700 dark:text-emerald-400">
            {formatPrice(product.price)}
          </p>
        </div>
      </article>
    </main>
  );
}
