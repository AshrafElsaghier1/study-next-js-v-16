import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/_lib/helpers";
import { getProducts } from "@/_lib/api";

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
    <main className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
        {products.map((product) => (
          <li key={product.id}>
            <Link
              href={`/products/${product.id}`}
              className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-[0_8px_30px_-18px_rgba(15,23,42,0.28)] transition duration-300 hover:-translate-y-1 hover:border-violet-300 hover:shadow-[0_24px_50px_-24px_rgba(91,33,182,0.4)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-700 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-violet-500/60 dark:focus-visible:outline-violet-300"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-br from-fuchsia-100 via-violet-100 to-indigo-200 dark:from-slate-800 dark:via-violet-950 dark:to-indigo-950">
                <Image
                  src={product.image}
                  alt={product.title}
                  width={800}
                  height={600}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/45 via-transparent to-transparent opacity-70"
                />
                {product.category && (
                  <span className="absolute start-4 top-4 rounded-full border border-white/50 bg-white/85 px-3 py-1 text-xs font-bold text-violet-900 shadow-sm backdrop-blur dark:border-white/10 dark:bg-slate-950/75 dark:text-violet-200">
                    {product.category}
                  </span>
                )}
              </div>
              <div className="flex flex-1 flex-col gap-3 p-5">
                <h2 className="line-clamp-1 text-lg font-bold leading-snug tracking-tight text-slate-900 transition-colors group-hover:text-violet-800 dark:text-white dark:group-hover:text-violet-300">
                  {product.title}
                </h2>
                <p className="line-clamp-2 min-h-12 text-sm leading-6 text-slate-500 dark:text-slate-400">
                  {product.description}
                </p>
                <div className="mt-auto flex items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
                  <p className="text-lg font-black text-violet-800 dark:text-amber-300">
                    {formatPrice(product.price)}
                  </p>
                  <span
                    aria-hidden="true"
                    className="flex size-9 items-center justify-center rounded-full bg-violet-100 text-violet-800 transition group-hover:bg-violet-700 group-hover:text-white dark:bg-violet-400/10 dark:text-violet-200 dark:group-hover:bg-violet-400 dark:group-hover:text-slate-950"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="size-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </span>
                </div>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
};

export default ProductItems;
