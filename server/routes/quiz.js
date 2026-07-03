const express = require("express");
const router = express.Router();
const {
  createQuiz, getAllQuizzes, updateQuiz, deleteQuiz,
  getPublishedQuizzes, getQuizById, submitQuiz, getMyAttempts,
} = require("../controllers/quizController");
const { protect, adminOnly } = require("../middleware/auth"); // your existing auth middleware

// Admin routes
router.post("/", protect, adminOnly, createQuiz);
router.get("/admin/all", protect, adminOnly, getAllQuizzes);
router.put("/:id", protect, adminOnly, updateQuiz);
router.delete("/:id", protect, adminOnly, deleteQuiz);

// User routes
router.get("/", protect, getPublishedQuizzes);
router.get("/my-attempts", protect, getMyAttempts);
router.get("/:id", protect, getQuizById);
router.post("/:id/submit", protect, submitQuiz);

module.exports = router;