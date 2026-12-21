const mongoose = require("mongoose");

const subjectSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "Subject must belong to a user"],
      index: true,
    },
    name: {
      type: String,
      required: [true, "Subject name is required"],
      trim: true,
      minlength: [2, "Subject name must be at least 2 characters"],
      maxlength: [50, "Subject name cannot exceed 50 characters"],
    },
    description: {
      type: String,
      trim: true,
      maxlength: [200, "Description cannot exceed 200 characters"],
      default: "",
    },
    color: {
      type: String,
      trim: true,
      default: "#3b82f6",
      match: [/^#([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/, "Color must be a valid hex code (e.g., #3b82f6)"],
    },
  },
  {
    timestamps: true,
  }
);

// Prevent duplicate subject names per user
subjectSchema.index({ userId: 1, name: 1 }, { unique: true });

module.exports = mongoose.model("Subject", subjectSchema);
