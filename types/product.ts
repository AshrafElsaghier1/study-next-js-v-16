import type { Types } from "mongoose";

export interface Product {
  id: string;
  title: string;
  description: string;
  price: number | string;
  image: string;
  category?: string;
}

export interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export interface ProductModalProps {
  product: Product;
}

export interface ProductApiRouteContext {
  params: Promise<{ id: string }>;
}

export interface ProductsLayoutProps {
  children: React.ReactNode;
  modal: React.ReactNode;
}

export interface ProductRecord {
  title: string;
  description: string;
  price: string;
  user: Types.ObjectId;
  image: string;
}
