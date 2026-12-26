"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const onProducts =
    pathname === "/products" || pathname.startsWith("/products/");

  return (
    <nav
      aria-label="Main"
      className="flex-center gap-4 border-b border-gray-200 bg-white px-4 py-2 dark:border-gray-800 dark:bg-gray-900"
    >
      <ul className="flex-center gap-4 text-base font-medium text-gray-900 dark:text-gray-100">
        <li>
          <Link
            href="/"
            aria-current={pathname === "/" ? "page" : undefined}
            className={pathname === "/" ? "text-yellow-500" : ""}
          >
            Home
          </Link>
        </li>
        <li>
          <Link
            href="/products"
            aria-current={onProducts ? "page" : undefined}
            className={onProducts ? "text-yellow-500" : ""}
          >
            Products
          </Link>
        </li>
        {pathname === "/about" && (
          <li>
            <Link href="/_foo">Foo</Link>
          </li>
        )}
      </ul>
    </nav>
  );
}
