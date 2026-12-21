import { NextResponse } from "next/server";
import { products } from "@/app/data/products";

export function GET() {
  return NextResponse.json(products, { status: 200 });
}
