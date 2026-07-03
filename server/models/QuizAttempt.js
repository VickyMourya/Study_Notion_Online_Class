const mongoose = require("mongoose");

const attemptSchema = new mongoose.Schema(
  {
    quiz: { type: mongoose.Schema.Types.ObjectId, ref: "Quiz", required: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    answers: [{ type: Number }], // selected option indices
    score: { type: Number },
    total: { type: Number },
  },
  { timestamps: true }
);

module.exports = mongoose.model("QuizAttempt", attemptSchema);