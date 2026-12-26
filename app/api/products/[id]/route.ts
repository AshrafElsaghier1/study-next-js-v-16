import mongoose from "mongoose";
import { NextResponse } from "next/server";
import connectDB from "@/_lib/db";
import ProductModel from "@/_lib/models/products";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function GET(_request: Request, { params }: RouteContext) {
  const { id } = await params;
  if (!mongoose.isValidObjectId(id)) {
    return NextResponse.json({ error: "Invalid product ID" }, { status: 400 });
  }

  try {
    await connectDB();
    const product = await ProductModel.findById(id)
      .select("title description price image")
      .lean();

    if (!product) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    return NextResponse.json(
      {
        id: product._id.toString(),
        title: product.title,
        description: product.description,
        price: product.price,
        image: product.image,
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("Error fetching product:", error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
}
