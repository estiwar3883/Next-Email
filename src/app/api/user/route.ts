import { NextRequest, NextResponse } from "next/server";
import { TOKEN_COOKIE_NAME, verifyAuthToken } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import User from "@/models/User";

export async function GET(request: NextRequest) {
  try {
    const token = request.cookies.get(TOKEN_COOKIE_NAME)?.value;

    if (!token) {
      return NextResponse.json(
        { success: false, message: "Authentication token is missing." },
        { status: 401 },
      );
    }

    const payload = verifyAuthToken(token);

    if (!payload) {
      return NextResponse.json(
        { success: false, message: "Authentication token is invalid." },
        { status: 401 },
      );
    }

    await connectDB();

    const user = await User.findById(payload.userId);

    if (!user) {
      return NextResponse.json(
        { success: false, message: "Authenticated user was not found." },
        { status: 404 },
      );
    }

    return NextResponse.json({
      success: true,
      user: {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    console.error("User route error:", error);

    return NextResponse.json(
      { success: false, message: "Could not load authenticated user." },
      { status: 500 },
    );
  }
}
