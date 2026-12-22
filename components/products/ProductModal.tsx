"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef } from "react";
import { formatPrice } from "@/lib/helpers";
;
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
      className="animate-fade-in fixed inset-0 z-50 flex items-end justify-center bg-slate-900/60 p-0 backdrop-blur-sm sm:items-center sm:p-6 dark:bg-black/75"
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={product.title}
        tabIndex={-1}
        className="animate-sheet-up relative flex max-h-[92dvh] w-full max-w-lg flex-col overflow-hidden rounded-t-[28px] bg-white shadow-2xl ring-1 ring-black/5 outline-none sm:animate-pop-in sm:rounded-3xl dark:bg-slate-900 dark:ring-white/10"
      >
        {/* Close button stays fixed while content scrolls */}
        <button
          type="button"
          onClick={close}
          aria-label="إغلاق النافذة"
          className="group absolute end-3 top-3 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/80 text-slate-700 shadow-md ring-1 ring-black/5 backdrop-blur-md transition duration-200 hover:scale-105 hover:bg-white hover:text-slate-900 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 dark:bg-slate-800/80 dark:text-slate-200 dark:ring-white/10 dark:hover:bg-slate-800 dark:hover:text-white dark:focus-visible:outline-white"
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

        <div className="flex-1 overflow-y-auto overscroll-contain">
          {/* Drag-handle hint (mobile only) */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-2 z-10 flex justify-center sm:hidden"
          >
            <span className="h-1.5 w-10 rounded-full bg-white/80 shadow-sm" />
          </div>

          <div className="group relative aspect-[4/3] w-full shrink-0 overflow-hidden bg-slate-100 dark:bg-slate-800">
            <Image
              src={product.image}
              alt={product.title}
              fill
              priority
              sizes="(max-width: 512px) 100vw, 512px"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/25 to-transparent"
            />
          </div>

          <div className="flex flex-col gap-4 p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
            <div className="flex flex-col items-start gap-3">
              <span className="inline-flex items-center rounded-full bg-emerald-50 px-3 py-1 text-lg font-bold text-emerald-700 ring-1 ring-emerald-600/15 dark:bg-emerald-400/10 dark:text-emerald-300 dark:ring-emerald-400/20">
                {formatPrice(product.price)}
              </span>
              <h2 className="text-balance text-xl leading-snug font-bold tracking-tight text-slate-900 sm:text-2xl dark:text-white">
                {product.title}
              </h2>
            </div>

            <div className="my-1 h-px w-full bg-slate-200 dark:bg-slate-800" />

            <div className="flex  gap-3 sm:flex-row sm:justify-start">
              <button
                type="button"
                onClick={close}
                className="inline-flex items-center justify-center rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 dark:focus-visible:outline-white"
              >
                إغلاق
              </button>

              {/* Plain anchor on purpose: a client-side Link to this same URL
              would be intercepted again and re-open the modal. */}
              <a
                href={`/products/${product.id}`}
                className="group/cta inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-900/20 transition hover:bg-slate-700 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 sm:flex-none dark:bg-white dark:text-slate-900 dark:shadow-none dark:hover:bg-slate-200 dark:focus-visible:outline-white"
              >
                افتح صفحة المنتج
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
