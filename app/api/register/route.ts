import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import connectDB from "@/_lib/db";
import UserModel from "@/_lib/models/user";

export async function POST(request: Request) {
  try {
    const { fullName, email, password } = await request.json();
    if (!fullName || !email || !password) {
      return NextResponse.json(
        { message: "All fields are required" },
        { status: 400 },
      );
    }

    await connectDB();
    const existingUser = await UserModel.findOne({ email });

    if (existingUser) {
      return NextResponse.json(
        { message: "User already exists" },
        { status: 400 },
      );
    }

    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    UserModel.create({ fullName, email, password: hashedPassword });

    return NextResponse.json(
      { message: "User registered successfully!!!!" },
      { status: 201 },
    );
  } catch (error) {
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
}
