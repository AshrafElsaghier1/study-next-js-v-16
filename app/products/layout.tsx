import type { ProductsLayoutProps } from "@/types/product";

export default function ProductsLayout({
  children,
  modal,
}: ProductsLayoutProps) {
  return (
    <>
      {children}
      {modal}
    </>
  );
}
