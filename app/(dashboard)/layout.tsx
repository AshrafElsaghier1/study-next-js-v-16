import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "E-commerce App",
  description: "Browse products",
};

export default function DashboardLayout({ children }: LayoutProps<"/">) {
  return <main>{children}X</main>;
}
