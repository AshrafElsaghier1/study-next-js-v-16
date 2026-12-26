// @ts-expect-error jsonwebtoken does not include TypeScript declarations
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function GET() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token || !process.env.JWT_SECRET) {
    return NextResponse.json(
      { authenticated: false },
      { status: 401 },
    );
  }

  try {
    jwt.verify(token, process.env.JWT_SECRET);
    return NextResponse.json({ authenticated: true });
  } catch {
    return NextResponse.json(
      { authenticated: false },
      { status: 401 },
    );
  }
}
