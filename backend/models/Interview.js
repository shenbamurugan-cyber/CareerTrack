
const mongoose = require("mongoose");

const interviewSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    company: {
      type: String,
      required: true,
      trim: true,
    },
    role: {
      type: String,
      required: true,
      trim: true,
    },
    round: {
      type: String,
      enum: ["Technical", "HR", "Managerial", "Final Round"],
      required: true,
    },
    date: {
      type: Date,
      required: true,
    },
    time: {
      type: String,
      required: true,
    },
    meetingLink: {
      type: String,
      default: "",
    },
    feedback: {
      type: String,
      default: "",
    },
    result: {
      type: String,
      enum: ["Scheduled", "Completed", "Passed", "Failed"],
      default: "Scheduled",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Interview", interviewSchema);
