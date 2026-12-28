
import { NextResponse } from "next/server";
import { randomInt, createHmac } from "crypto";

import connectDB from "@/lib/mongodb";
import User from "@/models/User";
import EmailVerification from "@/models/EmailVerification";
import { sendVerificationEmail } from "@/lib/email";

export async function POST(request) {
  try {
    await connectDB();

    const { name, email } = await request.json();

    if (!email) {
      return NextResponse.json(
        { success: false, message: "Email is required" },
        { status: 400 }
      );
    }

    const normalizedEmail = email.trim().toLowerCase();

    // Check whether the user already exists
    const existingUser = await User.findOne({
      email: normalizedEmail,
    });

    if (name && existingUser) {
      return NextResponse.json(
        { success: false, message: "Account already exists. Please log in." },
        { status: 409 }
      );
    }

    if (!name && !existingUser) {
      return NextResponse.json(
        { success: false, message: "Account not found. Please sign up." },
        { status: 404 }
      );
    }

    // Check resend cooldown (60 seconds)
    const existingOTP = await EmailVerification.findOne({
      email: normalizedEmail,
    });

    if (
      existingOTP &&
      Date.now() - existingOTP.lastSentAt.getTime() < 60 * 1000
    ) {
      return NextResponse.json(
        { success: false, message: "Please wait before requesting another OTP." },
        { status: 429 }
      );
    }

    // Generate a 6-digit OTP
    const otp = randomInt(100000, 1000000).toString();

    // Hash the OTP before saving
    const otpHash = createHmac("sha256", process.env.OTP_SECRET)
      .update(otp)
      .digest("hex");

    // Save or replace the existing OTP
    await EmailVerification.findOneAndUpdate(
      { email: normalizedEmail },
      {
        name: name?.trim() || existingUser?.name,
        otpHash,
        expiresAt: new Date(Date.now() + 5 * 60 * 1000),
        attempts: 0,
        lastSentAt: new Date(),
      },
      { upsert: true, new: true, runValidators: true }
    );

    // Send OTP email
    await sendVerificationEmail(normalizedEmail, otp);

    return NextResponse.json({
      success: true,
      message: "OTP sent successfully. Please check your email.",
    });
  } catch (error) {
    console.error("Send OTP Error:", error);

    return NextResponse.json(
      { success: false, message: "Unable to send OTP. Please try again." },
      { status: 500 }
    );
  }
}
