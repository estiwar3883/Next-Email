import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { hashPassword } from "@/lib/auth";
import { sendWelcomeEmail } from "@/lib/email";
import User from "@/models/User";

export async function POST(request: Request) {
  try {
    const { name, email, password } = await request.json();

    if (!name || !email || !password) {
      return NextResponse.json(
        { success: false, message: "Name, email and password are required." },
        { status: 400 },
      );
    }

    if (String(password).length < 6) {
      return NextResponse.json(
        {
          success: false,
          message: "Password must have at least 6 characters.",
        },
        { status: 400 },
      );
    }

    await connectDB();

    const normalizedEmail = String(email).toLowerCase().trim();
    const existingUser = await User.findOne({ email: normalizedEmail });

    if (existingUser) {
      return NextResponse.json(
        { success: false, message: "A user with this email already exists." },
        { status: 409 },
      );
    }

    const passwordHash = await hashPassword(String(password));
    const user = await User.create({
      name: String(name).trim(),
      email: normalizedEmail,
      password: passwordHash,
    });

    let emailSent = false;

    try {
      await sendWelcomeEmail({
        to: user.email,
        name: user.name,
      });
      emailSent = true;
    } catch (emailError) {
      console.error("Welcome email error:", emailError);
    }

    return NextResponse.json(
      {
        success: true,
        message: "User registered successfully.",
        emailSent,
        user: {
          id: user._id.toString(),
          name: user.name,
          email: user.email,
        },
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Register error:", error);

    return NextResponse.json(
      { success: false, message: "Could not register user." },
      { status: 500 },
    );
  }
}
