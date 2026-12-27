"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  useEffect(() => {
    const checkSession = async () => {
      try {
        const response = await fetch("/api/auth/session", {
          cache: "no-store",
        });
        setIsAuthenticated(response.ok);
      } catch {
        setIsAuthenticated(false);
      }
    };

    checkSession();
    window.addEventListener("auth-changed", checkSession);

    return () => {
      window.removeEventListener("auth-changed", checkSession);
    };
  }, [pathname]);

  const handleLogout = async () => {
    setIsLoggingOut(true);

    try {
      const response = await fetch("/api/logout", { method: "POST" });

      if (!response.ok) {
        return;
      }

      setIsAuthenticated(false);
      router.push("/login");
      router.refresh();
    } finally {
      setIsLoggingOut(false);
    }
  };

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
        <li>
          <Link href="/_foo">Foo</Link>
        </li>
        <li>
          <Link href="/about">About</Link>
        </li>
        <li>
          <Link href="/docs/nextjs/routing">docs</Link>
        </li>
      </ul>
      {isAuthenticated ? (
        <button
          type="button"
          onClick={handleLogout}
          disabled={isLoggingOut}
          className="ml-auto rounded-md border border-gray-300 px-3 py-1.5 text-sm font-medium text-gray-900 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-60 dark:border-gray-700 dark:text-gray-100 dark:hover:bg-gray-800"
        >
          {isLoggingOut ? "Logging out..." : "Logout"}
        </button>
      ) : (
        <Link
          href="/login"
          className="ml-auto rounded-md border border-gray-300 px-3 py-1.5 text-sm font-medium text-gray-900 hover:bg-gray-100 dark:border-gray-700 dark:text-gray-100 dark:hover:bg-gray-800"
        >
          Login
        </Link>
      )}
    </nav>
  );
}
