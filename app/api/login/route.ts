import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import connectDB from "@/_lib/db";
import UserModel from "@/_lib/models/user";
// @ts-expect-error jsonwebtoken does not include TypeScript declarations
import jwt from "jsonwebtoken";

export async function POST(request: Request) {
  const { email, password } = await request.json();

  if (!email || !password) {
    return NextResponse.json(
      { message: "Email and password are required." },
      { status: 400 },
    );
  }

  await connectDB();

  const user = await UserModel.findOne({ email }).select("+password");

  if (!user) {
    return NextResponse.json(
      { message: "Email or password is incorrect." },
      { status: 401 },
    );
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);

  if (!isPasswordValid) {
    return NextResponse.json(
      { message: "Email or password is incorrect." },
      { status: 401 },
    );
  }
  const token = jwt.sign(
    { id: user._id, email: user.email },
    process.env.JWT_SECRET as string,
    { expiresIn: "7d" },
  );

  const response = NextResponse.json(
    {
      message: "Login successful.",
      user: { id: user._id, email: user.email, fullName: user.fullName },
    },

    { status: 200 },
  );

  response.cookies.set({
    name: "token",
    value: token,
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: 7 * 24 * 60 * 60,
  });

  return response;
}
