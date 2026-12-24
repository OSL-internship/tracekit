import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { createHash } from "crypto";
import connectDB from "@/lib/mongodb";
import Session from "@/models/Session";

export async function POST() {
  try {
    await connectDB();

    const cookieStore = await cookies();
    const sessionToken = cookieStore.get("tracekit_session")?.value;

    if (sessionToken) {
      const tokenHash = createHash("sha256")
        .update(sessionToken)
        .digest("hex");

      await Session.deleteOne({ tokenHash });
    }

    const response = NextResponse.json({
      success: true,
      message: "Logged out successfully",
    });

    response.cookies.set("tracekit_session", "", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 0,
    });

    return response;

  } catch (error) {
    console.error("Logout Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Logout failed",
      },
      { status: 500 }
    );
  }
}