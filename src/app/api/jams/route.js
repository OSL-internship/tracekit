import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Jam from "@/models/Jam";
import { getCurrentUser } from "@/lib/auth";

export async function POST(request) {
  try {
    await connectDB();
    const currentUser = await getCurrentUser();

    if (!currentUser) {
      return NextResponse.json(
        { success: false, message: "Unauthorized. Please login." },
        { status: 401 },
      );
    }


    const body = await request.json();

    const { title, type, mediaUrl, thumbnailUrl, source } = body;

    // Validate required field
    if (!type || !["screenshot", "recording"].includes(type)) {
      return NextResponse.json(
        {
          success: false,
          message: "Valid Jam type is required",
        },
        { status: 400 },
      );
    }

    // Create new Jam
    const jam = await Jam.create({
      title: title?.trim() || "Untitled Jam",
      type,
      mediaUrl: mediaUrl || null,
      thumbnailUrl: thumbnailUrl || null,
      source: source || "extension",
      consoleLogs: body.consoleLogs || [],
      networkRequests: body.networkRequests || [],
      environment: body.environment || {},
      actions: body.actions || [],
      createdBy: currentUser._id,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Jam created successfully",
        jam,
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Create Jam Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to create Jam",
      },
      { status: 500 },
    );
  }
}

export async function GET() {
  try {
    await connectDB();

    const currentUser = await getCurrentUser();

    if (!currentUser) {
      return NextResponse.json(
        { success: false, message: "Unauthorized. Please login." },
        { status: 401 }
      );
    }

    const jams = await Jam.find({
      createdBy: currentUser._id,
    }).sort({ createdAt: -1 });

    return NextResponse.json({
      success: true,
      jams,
    });
  } catch (error) {
    console.error("Fetch Jams Error:", error);

    return NextResponse.json(
      { success: false, message: "Failed to fetch Jams" },
      { status: 500 }
    );
  }
}