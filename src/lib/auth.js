import { cookies } from "next/headers";
import { createHash } from "crypto";
import connectDB from "@/lib/mongodb";
import Session from "@/models/Session";

export async function getCurrentUser() {
  try {
    await connectDB();

    // Get session token from cookie
    const cookieStore = await cookies();
    const sessionToken = cookieStore.get("tracekit_session")?.value;

    if (!sessionToken) {
      return null;
    }

    // Hash the token
    const tokenHash = createHash("sha256")
      .update(sessionToken)
      .digest("hex");

    // Find valid session
    const session = await Session.findOne({
      tokenHash,
      expiresAt: { $gt: new Date() },
    }).populate("userId", "name email");

    if (!session || !session.userId) {
      return null;
    }

    return session.userId;

  } catch (error) {
    console.error("Authentication Error:", error);
    return null;
  }
}