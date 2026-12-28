
import { NextResponse } from "next/server";
import { OAuth2Client } from "google-auth-library";
import { createHash, randomBytes } from "crypto";

import connectDB from "@/lib/mongodb";
import User from "@/models/User";
import Session from "@/models/Session";

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

export async function POST(request) {
  try {
    await connectDB();

    const { credential } = await request.json();

    if (!credential) {
      return NextResponse.json(
        { success: false, message: "Google credential is required" },
        { status: 400 }
      );
    }

    // Verify Google ID token
    const ticket = await client.verifyIdToken({
      idToken: credential,
      audience: process.env.GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();

    if (!payload?.email || !payload.email_verified) {
      return NextResponse.json(
        { success: false, message: "Google email is not verified" },
        { status: 401 }
      );
    }

    const email = payload.email.toLowerCase();
    const googleId = payload.sub;

    // Find existing user
    let user = await User.findOne({ email });

    if (user) {
      // Check whether this Google account is already linked
      if (user.googleId && user.googleId !== googleId) {
        return NextResponse.json(
          { success: false, message: "This email is linked to another Google account" },
          { status: 409 }
        );
      }

      // Link Google account to an existing email account
      if (!user.googleId) {
        user.googleId = googleId;
        await user.save();
      }
    } else {
      // Create new user
      user = await User.create({
        name: payload.name || email.split("@")[0],
        email,
        googleId,
      });
    }

    // Create session
    const sessionToken = randomBytes(32).toString("hex");

    const tokenHash = createHash("sha256")
      .update(sessionToken)
      .digest("hex");

    const expiresAt = new Date(
      Date.now() + 7 * 24 * 60 * 60 * 1000
    );

    await Session.create({
      userId: user._id,
      tokenHash,
      expiresAt,
    });

    const response = NextResponse.json({
      success: true,
      message: "Google login successful",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });

    response.cookies.set("tracekit_session", sessionToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });

    return response;
  } catch (error) {
    console.error("Google Auth Error:", error);

    return NextResponse.json(
      { success: false, message: "Google authentication failed" },
      { status: 401 }
    );
  }
}
