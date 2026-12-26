// @ts-expect-error jsonwebtoken does not include TypeScript declarations
import jwt from "jsonwebtoken";
import { NextResponse } from "next/server";
import connectDB from "@/_lib/db";
import ProductModel from "@/_lib/models/products";
import { cookies } from "next/headers";

export async function POST(req: Request) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;
    if (!token) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const secret = process.env.JWT_SECRET;
    if (!secret) {
      console.error("JWT_SECRET is not configured");
      return NextResponse.json(
        { message: "Internal Server Error" },
        { status: 500 },
      );
    }

    let decodedToken: unknown;
    try {
      decodedToken = jwt.verify(token, secret);
    } catch {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    if (
      typeof decodedToken !== "object" ||
      decodedToken === null ||
      !("id" in decodedToken) ||
      typeof decodedToken.id !== "string"
    ) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    let body: unknown;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json(
        { message: "Please provide valid JSON" },
        { status: 400 },
      );
    }

    if (typeof body !== "object" || body === null || Array.isArray(body)) {
      return NextResponse.json(
        { message: "Please provide all required fields" },
        { status: 400 },
      );
    }

    const { title, description, price, image } = body as {
      title?: string;
      description?: string;
      price?: number;
      image?: string;
    };
    if (
      typeof title !== "string" ||
      !title.trim() ||
      typeof description !== "string" ||
      !description.trim() ||
      typeof price !== "number" ||
      !Number.isFinite(price) ||
      typeof image !== "string" ||
      !image.trim()
    ) {
      return NextResponse.json(
        { message: "Please provide all required fields" },
        { status: 400 },
      );
    }
    await connectDB();

    const newProduct = new ProductModel({
      title: title.trim(),
      description: description.trim(),
      image: image.trim(),
      price,
      user: decodedToken.id,
    });

    const savedProduct = await newProduct.save();

    return NextResponse.json(savedProduct, { status: 201 });
  } catch (error) {
    console.error("Error creating product:", error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
}

export async function GET() {
  try {
    await connectDB();
    const products = await ProductModel.find()
      .select("title description price image")
      .lean();

    return NextResponse.json(
      products.map((product) => ({
        id: product._id.toString(),
        title: product.title,
        description: product.description,
        price: product.price,
        image: product.image,
      })),
      { status: 200 },
    );
  } catch (error) {
    console.error("Error fetching products:", error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
}
