"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef } from "react";
import { formatPrice } from "@/_lib/helpers";
import type { Product } from "@/types/product";

const FOCUSABLE_SELECTOR = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  '[tabindex]:not([tabindex="-1"])',
].join(",");

export default function ProductModal({ product }: { product: Product }) {
  const router = useRouter();
  const dialogRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const restoreFocusRef = useRef<HTMLElement | null>(null);

  const close = useCallback(() => {
    router.back();
  }, [router]);

  // Focus: move focus into the dialog on mount, and put it back where it was
  // when the modal unmounts.
  useEffect(() => {
    restoreFocusRef.current = document.activeElement as HTMLElement | null;
    dialogRef.current?.focus();

    return () => {
      const previous = restoreFocusRef.current;
      if (previous && typeof previous.focus === "function") {
        previous.focus();
      }
    };
  }, []);

  // Scroll lock, with scrollbar-width compensation so the page doesn't jump
  // sideways when the scrollbar disappears.
  useEffect(() => {
    const { body, documentElement } = document;
    const scrollbarWidth = window.innerWidth - documentElement.clientWidth;
    const previousOverflow = body.style.overflow;
    const previousPaddingRight = body.style.paddingRight;

    body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      body.style.paddingRight = `${scrollbarWidth}px`;
    }

    return () => {
      body.style.overflow = previousOverflow;
      body.style.paddingRight = previousPaddingRight;
    };
  }, []);

  // Escape closes, Tab is trapped inside the dialog.
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        return;
      }

      if (event.key !== "Tab") {
        return;
      }

      const dialog = dialogRef.current;
      if (!dialog) {
        return;
      }

      const focusable = Array.from(
        dialog.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
      ).filter((element) => element.offsetParent !== null);

      if (focusable.length === 0) {
        event.preventDefault();
        dialog.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (event.shiftKey) {
        if (active === first || active === dialog || !dialog.contains(active)) {
          event.preventDefault();
          last.focus();
        }
        return;
      }

      if (active === last || !dialog.contains(active)) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [close]);

  function handleBackdropMouseDown(event: React.MouseEvent<HTMLDivElement>) {
    if (event.target === event.currentTarget) {
      close();
    }
  }

  return (
    // <div
    //   ref={backdropRef}
    //   onMouseDown={handleBackdropMouseDown}
    //   className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/50 p-0 backdrop-blur-sm sm:items-center sm:p-6 dark:bg-black/70"
    // >
    //   <div
    //     ref={dialogRef}
    //     role="dialog"
    //     aria-modal="true"
    //     aria-label={product.title}
    //     tabIndex={-1}
    //     className="relative flex max-h-[90dvh] w-full max-w-lg flex-col overflow-y-auto overscroll-contain rounded-t-3xl bg-white shadow-2xl outline-none sm:rounded-3xl dark:bg-slate-900"
    //   >
    //     <button
    //       type="button"
    //       onClick={close}
    //       aria-label="إغلاق النافذة"
    //       className="absolute end-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-xl leading-none text-slate-700 shadow-sm transition hover:bg-white hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 dark:bg-slate-800/90 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-white dark:focus-visible:outline-white"
    //     >
    //       <span aria-hidden="true">×</span>
    //     </button>

    //     <div className="relative aspect-[4/3] w-full shrink-0 bg-slate-100 dark:bg-slate-800">
    //       <Image
    //         src={product.image}
    //         alt={product.title}
    //         width={400}
    //         height={200}
    //         sizes="(max-width: 640px) 100vw, 200px"
    //         className="h-full w-full object-cover"
    //       />
    //     </div>

    //     <div className="flex flex-col gap-3 p-6">
    //       <h2 className="text-xl font-bold tracking-tight sm:text-2xl">
    //         {product.title}
    //       </h2>
    //       <p className="text-lg font-bold text-emerald-700 dark:text-emerald-400">
    //         {formatPrice(product.price)}
    //       </p>

    //       <div className="mt-2 flex flex-wrap gap-3">
    //         {/* Plain anchor on purpose: a client-side Link to this same URL
    //             would be intercepted again and re-open the modal. */}
    //         <a
    //           href={`/products/${product.id}`}
    //           className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200 dark:focus-visible:outline-white"
    //         >
    //           افتح صفحة المنتج
    //         </a>
    //         <button
    //           type="button"
    //           onClick={close}
    //           className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 dark:focus-visible:outline-white"
    //         >
    //           إغلاق
    //         </button>
    //       </div>
    //     </div>
    //   </div>
    // </div>
    <div
      ref={backdropRef}
      onMouseDown={handleBackdropMouseDown}
      className="animate-fade-in fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-3 backdrop-blur-sm sm:p-6"
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={product.title}
        tabIndex={-1}
        className="animate-pop-in relative grid h-[90dvh] max-h-[760px] w-full max-w-5xl grid-rows-[0.9fr_1.1fr] overflow-hidden rounded-3xl bg-slate-950 text-white shadow-2xl ring-1 ring-white/15 outline-none [@media(max-height:500px)]:h-[96dvh] [@media(max-height:500px)]:grid-rows-[0.55fr_1.45fr] sm:grid-cols-[1.05fr_0.95fr] sm:grid-rows-1"
      >
        <button
          type="button"
          onClick={close}
          aria-label="إغلاق النافذة"
          className="group absolute end-3 top-3 z-30 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-slate-950/60 text-white shadow-lg backdrop-blur-md transition duration-200 hover:scale-105 hover:bg-slate-950/85 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:end-5 sm:top-5"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="h-5 w-5 transition-transform duration-200 group-hover:rotate-90"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>

        <div className="group relative min-h-0 overflow-hidden bg-gradient-to-br from-fuchsia-700 via-violet-700 to-indigo-900">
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
            className="absolute inset-0 bg-gradient-to-t from-indigo-950/50 via-transparent to-fuchsia-950/15"
          />
        </div>

        <div className="relative row-start-2 flex min-h-0 flex-col justify-center gap-2 overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 px-4 py-3 [@media(max-height:500px)]:gap-1 [@media(max-height:500px)]:px-3 [@media(max-height:500px)]:py-2 sm:row-start-auto sm:gap-3 sm:px-7 sm:py-5">
          <div className="mx-auto flex w-full max-w-xl flex-col gap-2 sm:gap-3">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -end-24 -top-24 size-64 rounded-full bg-fuchsia-500/15 blur-3xl"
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

            <div className="relative flex flex-col gap-2">
              <h2 className="line-clamp-2 text-balance text-xl leading-tight font-black tracking-tight [@media(max-height:500px)]:line-clamp-1 [@media(max-height:500px)]:text-lg sm:text-3xl">
                {product.title}
              </h2>
              <p className="line-clamp-2 text-xs leading-5 text-slate-300 [@media(max-height:500px)]:line-clamp-1 sm:text-sm sm:leading-6">
                {product.description}
              </p>
            </div>

            <div className="relative flex items-center justify-between gap-4 rounded-2xl border border-white/15 bg-white/[0.06] p-3 shadow-inner shadow-white/[0.03] sm:max-w-sm sm:p-4">
              <span className="mb-1 block text-xs font-semibold tracking-wide text-slate-400">
                السعر
              </span>
              <span className="text-xl font-black text-amber-300 sm:text-3xl">
                {formatPrice(product.price)}
              </span>
            </div>

            <div className="relative flex flex-row gap-3">
              <button
                type="button"
                onClick={close}
                className="inline-flex items-center justify-center rounded-xl border border-white/20 bg-slate-950/50 px-4 py-2.5 text-sm font-bold text-white backdrop-blur-md transition hover:border-white/40 hover:bg-white/10 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:px-5 sm:py-3"
              >
                إغلاق
              </button>

              {/* Plain anchor on purpose: a client-side Link to this same URL
              would be intercepted again and re-open the modal. */}
              <a
                href={`/products/${product.id}`}
                className="group/cta inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-amber-300 px-4 py-2.5 text-sm font-black text-slate-950 shadow-lg shadow-amber-950/20 transition hover:bg-amber-200 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-200 sm:flex-none sm:px-5 sm:py-3"
              >
                عرض المنتج الكامل
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-4 w-4 transition-transform duration-200 group-hover/cta:-translate-x-1 rtl:rotate-0 ltr:rotate-180 ltr:group-hover/cta:translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M19 12H5M12 19l-7-7 7-7" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
