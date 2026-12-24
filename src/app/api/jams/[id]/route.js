import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Jam from "@/models/Jam";
import mongoose from "mongoose";

export async function GET(request, { params }) {
  try {
    await connectDB();

    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid Jam ID",
        },
        { status: 400 }
      );
    }

    const jam = await Jam.findById(id);

    if (!jam) {
      return NextResponse.json(
        {
          success: false,
          message: "Jam not found",
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      jam,
    });

  } catch (error) {
    console.error("Fetch Jam Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch Jam",
      },
      { status: 500 }
    );
  }
}