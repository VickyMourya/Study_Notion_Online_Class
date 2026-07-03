const Quiz = require("../models/Quiz");
const QuizAttempt = require("../models/QuizAttempt");

// ADMIN: Create a quiz
exports.createQuiz = async (req, res) => {
  try {
    const quiz = await Quiz.create({ ...req.body, createdBy: req.user._id });
    res.status(201).json(quiz);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ADMIN: Get all quizzes
exports.getAllQuizzes = async (req, res) => {
  try {
    const quizzes = await Quiz.find().sort({ createdAt: -1 });
    res.json(quizzes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ADMIN: Update quiz
exports.updateQuiz = async (req, res) => {
  try {
    const quiz = await Quiz.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(quiz);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ADMIN: Delete quiz
exports.deleteQuiz = async (req, res) => {
  try {
    await Quiz.findByIdAndDelete(req.params.id);
    res.json({ message: "Quiz deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// USER: Get published quizzes
exports.getPublishedQuizzes = async (req, res) => {
  try {
    const quizzes = await Quiz.find({ isPublished: true }).select("-questions.correctOption");
    res.json(quizzes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// USER: Get single quiz (without answers)
exports.getQuizById = async (req, res) => {
  try {
    const quiz = await Quiz.findOne({ _id: req.params.id, isPublished: true });
    if (!quiz) return res.status(404).json({ message: "Quiz not found" });

    // Hide correct answers
    const safeQuiz = quiz.toObject();
    safeQuiz.questions = safeQuiz.questions.map(({ correctOption, ...q }) => q);
    res.json(safeQuiz);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// USER: Submit quiz
exports.submitQuiz = async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id);
    if (!quiz) return res.status(404).json({ message: "Quiz not found" });

    const { answers } = req.body;
    let score = 0;
    quiz.questions.forEach((q, i) => {
      if (answers[i] === q.correctOption) score++;
    });

    const attempt = await QuizAttempt.create({
      quiz: quiz._id,
      user: req.user._id,
      answers,
      score,
      total: quiz.questions.length,
    });

    res.json({ score, total: quiz.questions.length, attempt });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// USER: My attempts
exports.getMyAttempts = async (req, res) => {
  try {
    const attempts = await QuizAttempt.find({ user: req.user._id }).populate("quiz", "title");
    res.json(attempts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};