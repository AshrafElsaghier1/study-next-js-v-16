import Link from "next/link";

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-950 px-6 text-slate-100">
      <div className="pointer-events-none absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-indigo-500/40 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 right-1/4 h-72 w-72 rounded-full bg-cyan-400/25 blur-[100px]" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.04] [background-image:linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] [background-size:64px_64px]" />

      <div className="relative w-full max-w-lg text-center">
        <p className="text-xs font-medium uppercase tracking-[0.3em] text-indigo-300">
          Error 404
        </p>
        <h1 className="mt-4 bg-gradient-to-b from-white to-slate-500 bg-clip-text text-8xl font-black tracking-tight text-transparent sm:text-9xl">
          404
        </h1>
        <h2 className="mt-4 text-2xl font-semibold tracking-tight">
          This page took a wrong turn
        </h2>
        <p className="mt-3 text-slate-400">
          The link may be broken, or the page may have moved somewhere else.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex w-full items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-200 sm:w-auto"
          >
            Back to home
          </Link>
          <Link
            href="/products"
            className="inline-flex w-full items-center justify-center rounded-full border border-slate-700 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:border-slate-500 hover:bg-slate-900 sm:w-auto"
          >
            Browse the products
          </Link>
        </div>

        <p className="mt-10 text-xs text-slate-600">
          If you think this is a mistake, refresh the page or try again later.
        </p>
      </div>
    </main>
  );
}
