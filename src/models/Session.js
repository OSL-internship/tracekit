import mongoose from "mongoose";

const SessionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    tokenHash: {
      type: String,
      required: true,
      unique: true,
    },

    expiresAt: {
      type: Date,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

// MongoDB automatically deletes expired sessions.
SessionSchema.index(
  { expiresAt: 1 },
  { expireAfterSeconds: 0 }
);

const Session =
  mongoose.models.Session ||
  mongoose.model("Session", SessionSchema);

export default Session;