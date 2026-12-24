
import mongoose from "mongoose";

const JamSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      default: "Untitled Jam",
      trim: true,
    },

    type: {
      type: String,
      enum: ["screenshot", "recording"],
      required: true,
    },

    mediaUrl: {
      type: String,
      default: null,
    },

    thumbnailUrl: {
      type: String,
      default: null,
    },

    status: {
      type: String,
      enum: ["open", "resolved"],
      default: "open",
    },

    source: {
      type: String,
      enum: ["extension", "recording-link"],
      default: "extension",
    },

    consoleLogs: [
      {
        level: String,
        message: String,
        timestamp: Date,
      },
    ],

    networkRequests: [
      {
        url: String,
        method: String,
        status: Number,
        duration: Number,
        timestamp: Date,
      },
    ],

    environment: {
      browser: String,
      browserVersion: String,
      operatingSystem: String,
      device: String,
      screenResolution: String,
      url: String,
    },

    actions: [
      {
        action: String,
        timestamp: Date,
      },
    ],

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  {
    timestamps: true,
  }
);

const Jam =
  mongoose.models.Jam || mongoose.model("Jam", JamSchema);

export default Jam;
