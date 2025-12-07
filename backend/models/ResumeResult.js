const mongoose = require("mongoose");

const ResumeResultSchema = new mongoose.Schema({
  resumeText: { type: String, required: true },
  jobRole: { type: String, required: true },
  foundSkills: [String],
  matchedSkills: [String],
  missingSkills: [String],
  jobFitPercentage: Number,
  suggestions: [String],                  // missing skills suggestions
  resumeImprovementSuggestions: [String], // ✅ add this field
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("ResumeResult", ResumeResultSchema);
