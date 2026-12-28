
import { NextResponse } from "next/server";
import {
  createHash,
  createHmac,
  randomBytes,
  timingSafeEqual,
} from "crypto";

import connectDB from "@/lib/mongodb";
import User from "@/models/User";
import Session from "@/models/Session";
import EmailVerification from "@/models/EmailVerification";

export async function POST(request) {
  try {
    await connectDB();

    const { email, otp } = await request.json();

    if (!email || !otp) {
      return NextResponse.json(
        { success: false, message: "Email and OTP are required" },
        { status: 400 }
      );
    }

    const normalizedEmail = email.trim().toLowerCase();

    const verification = await EmailVerification.findOne({
      email: normalizedEmail,
    });

    if (!verification) {
      return NextResponse.json(
        { success: false, message: "OTP not found. Please request a new one." },
        { status: 400 }
      );
    }

    // Check OTP expiry
    if (verification.expiresAt < new Date()) {
      await EmailVerification.deleteOne({ _id: verification._id });

      return NextResponse.json(
        { success: false, message: "OTP has expired. Please request a new one." },
        { status: 400 }
      );
    }

    // Check maximum attempts
    if (verification.attempts >= 5) {
      await EmailVerification.deleteOne({ _id: verification._id });

      return NextResponse.json(
        { success: false, message: "Too many attempts. Please request a new OTP." },
        { status: 429 }
      );
    }

    // Hash the entered OTP
    const enteredHash = createHmac("sha256", process.env.OTP_SECRET)
      .update(otp.toString())
      .digest("hex");

    const isValid = timingSafeEqual(
      Buffer.from(enteredHash, "hex"),
      Buffer.from(verification.otpHash, "hex")
    );

    // Handle incorrect OTP
    if (!isValid) {
      verification.attempts += 1;

      if (verification.attempts >= 5) {
        await EmailVerification.deleteOne({ _id: verification._id });
      } else {
        await verification.save();
      }

      return NextResponse.json(
        {
          success: false,
          message:
            verification.attempts >= 5
              ? "Too many attempts. Please request a new OTP."
              : "Incorrect OTP. Please try again.",
        },
        { status: 400 }
      );
    }

    // Find existing user or create a new one
    let user = await User.findOne({ email: normalizedEmail });

    if (!user) {
      if (!verification.name) {
        return NextResponse.json(
          { success: false, message: "Signup information is missing. Please sign up again." },
          { status: 400 }
        );
      }

      user = await User.create({
        name: verification.name,
        email: normalizedEmail,
      });
    }

    // Generate session token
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

    // Delete used OTP
    await EmailVerification.deleteOne({ _id: verification._id });

    const response = NextResponse.json({
      success: true,
      message: "Login successful",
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
    console.error("Verify OTP Error:", error);

    return NextResponse.json(
      { success: false, message: "OTP verification failed" },
      { status: 500 }
    );
  }
}
