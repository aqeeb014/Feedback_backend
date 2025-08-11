const express = require("express");
const router = express.Router();
const {
  createFeedback,
  getFeedbacks,
} = require("../controllers/feedbackController");

// Route: POST /api/feedback → Submit feedback
router.post("/", createFeedback);

// Route: GET /api/feedback → Get all feedback
router.get("/", getFeedbacks);

module.exports = router;
