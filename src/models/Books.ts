import mongoose, { Schema, model, models } from "mongoose";

export type BookStatus = "WANT_TO_READ" | "READING" | "COMPLETED";

const BookSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    author: {
      type: String,
      required: true,
      trim: true,
    },

    tags: {
      type: [String],
      default: [],
    },

    status: {
      type: String,
      enum: ["WANT_TO_READ", "READING", "COMPLETED"],
      default: "WANT_TO_READ",
    },

    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

export default models.Book || model("Book", BookSchema);