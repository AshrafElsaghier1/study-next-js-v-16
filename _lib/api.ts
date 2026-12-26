import "server-only";
import mongoose from "mongoose";
import type { Product } from "@/types/product";
import connectDB from "@/_lib/db";
import ProductModel from "@/_lib/models/products";

export function sanitizeId(value: string): string {
  return value.replace(/^(\(\.{1,3}\))+/, "");
}

export async function getProducts(): Promise<Product[]> {
  await connectDB();
  const products = await ProductModel.find()
    .select("title description price image")
    .lean();

  return products.map((product) => ({
    id: product._id.toString(),
    title: product.title,
    description: product.description,
    price: product.price,
    image: product.image,
  }));
}

export async function getProduct(id: string): Promise<Product | null> {
  const productId = sanitizeId(id);
  if (!mongoose.isValidObjectId(productId)) {
    return null;
  }

  await connectDB();
  const product = await ProductModel.findById(productId)
    .select("title description price image")
    .lean();

  if (!product) {
    return null;
  }

  return {
    id: product._id.toString(),
    title: product.title,
    description: product.description,
    price: product.price,
    image: product.image,
  };
}
