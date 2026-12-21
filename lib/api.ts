import type { Product } from "@/app/data/products";

// Base URL for server-side fetches to our own API.
// NEXT_PUBLIC_SITE_URL wins; on Vercel we fall back to the deployment URL;
// locally we fall back to localhost.
export function sanitizeId(value: string): string {
  return value.replace(/^(\(\.{1,3}\))+/, "");
}
export function getBaseUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  }
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }
  return `http://localhost:${process.env.PORT ?? 3000}`;
}

export async function getProducts(): Promise<Product[]> {
  const res = await fetch(`${getBaseUrl()}/api/products`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error(`Failed to fetch products: ${res.status}`);
  }

  return res.json();
}

// Returns null when the product does not exist (404) or the id is invalid (400).
export async function getProduct(id: string): Promise<Product | null> {
  const res = await fetch(`${getBaseUrl()}/api/products/${sanitizeId(id)}`, {
    cache: "no-store",
  });

  if (res.status === 404 || res.status === 400) return null;
  if (!res.ok) {
    throw new Error(`Failed to fetch product ${id}: ${res.status}`);
  }

  return res.json();
}
