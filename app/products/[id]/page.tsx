import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct } from "@/_lib/api";
import { formatPrice } from "@/_lib/helpers";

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
    <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <Link
        href="/products"
        className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-700 shadow-sm transition hover:border-violet-300 hover:text-violet-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-violet-500 dark:hover:text-violet-300 dark:focus-visible:outline-violet-300"
      >
        <span aria-hidden="true">←</span>
        رجوع لكل المنتجات
      </Link>

      <article className="mt-6 overflow-hidden rounded-[2rem] border border-slate-200/80 bg-white shadow-[0_24px_80px_-40px_rgba(30,27,75,0.38)] dark:border-slate-800 dark:bg-slate-950">
        <div className="grid sm:grid-cols-[1.05fr_0.95fr]">
          <div className="group relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-br from-fuchsia-700 via-violet-700 to-indigo-950 sm:aspect-auto sm:min-h-[520px]">
            <Image
              src={product.image}
              alt={product.title}
              fill
              priority
              sizes="(max-width: 640px) 100vw, 55vw"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-indigo-950/55 via-transparent to-fuchsia-950/15"
            />
          </div>

          <div className="relative flex flex-col justify-center gap-6 overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 p-6 text-white sm:p-10 lg:p-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -end-24 -top-24 size-64 rounded-full bg-fuchsia-500/20 blur-3xl"
            />
            <div className="relative flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-fuchsia-300/25 bg-fuchsia-400/10 px-3 py-1 text-xs font-bold tracking-wide text-fuchsia-200">
                تفاصيل المنتج
              </span>
              {product.category && (
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-slate-200">
                  {product.category}
                </span>
              )}
            </div>
            <h1 className="relative text-balance text-3xl leading-tight font-black tracking-tight sm:text-4xl">
              {product.title}
            </h1>
            <p className="relative text-base leading-7 text-slate-300">
              {product.description}
            </p>
            <div className="relative rounded-2xl border border-white/10 bg-white/[0.06] p-5">
              <span className="mb-1 block text-xs font-semibold tracking-wide text-slate-400">
                السعر
              </span>
              <p className="text-3xl font-black text-amber-300">
                {formatPrice(product.price)}
              </p>
            </div>
          </div>
        </div>
      </article>
    </main>
  );
}
