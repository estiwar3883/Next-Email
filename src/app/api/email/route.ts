import { NextRequest, NextResponse } from "next/server";
import { TOKEN_COOKIE_NAME, verifyAuthToken } from "@/lib/auth";
import { sendManualEmail } from "@/lib/email";

type EmailRequestBody = {
  to?: string;
  subject?: string;
  name?: string;
};

export async function POST(request: NextRequest) {
  try {
    const token = request.cookies.get(TOKEN_COOKIE_NAME)?.value;
    const payload = token ? verifyAuthToken(token) : null;

    if (!payload) {
      return NextResponse.json(
        { success: false, message: "Authentication is required." },
        { status: 401 },
      );
    }

    const { to, subject, name }: EmailRequestBody = await request.json();

    if (!to) {
      return NextResponse.json(
        { success: false, message: "Recipient email is required." },
        { status: 400 },
      );
    }

    const info = await sendManualEmail({
      to,
      subject,
      name: name ?? payload.name,
    });

    return NextResponse.json({
      success: true,
      message: "Email sent successfully.",
      id: info.messageId,
    });
  } catch (error) {
    console.error("Email route error:", error);

    return NextResponse.json(
      { success: false, message: "Could not send email." },
      { status: 500 },
    );
  }
}
