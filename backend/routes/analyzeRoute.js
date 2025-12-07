const express = require("express");
const router = express.Router();

const extractSkills = require("../ai/extractSkills");
const calculateJobFit = require("../ai/jobFit");
const generateSuggestions = require("../ai/suggestions");
const generateResumeSuggestions = require("../ai/resumeSuggestions");

// MongoDB Model
const ResumeResult = require("../models/ResumeResult");

// Auth middleware
const authMiddleware = require("../middleware/authMiddleware");

// UPDATED ROLE MAP (MUST match frontend options)
const roleMap = {
  "SDE": "sde",
  "Frontend Developer": "frontend",
  "Backend Developer": "backend",
  "Full Stack Developer": "fullstack",
  "Data Analyst": "dataAnalyst",
  "Android Developer": "android",
  "DevOps Engineer": "devops",
  "Cloud Engineer": "cloud",
  "Machine Learning Engineer": "ml",
  "AI Engineer": "ai",
  "Cybersecurity Analyst": "cybersecurity",
  "QA / Test Engineer": "qa",
  "UI/UX Designer": "uiux",
  "Flutter Developer": "flutter",
  "iOS Developer": "ios",
  "Data Engineer": "dataEngineer",
  "Database Administrator": "dba",
  "System Administrator": "sysadmin",
  "Blockchain Developer": "blockchain",
  "Site Reliability Engineer (SRE)": "sre",
  "Java Developer": "javaDev",
  "Python Developer": "pythonDev",
  ".NET Developer": "dotnetDev",
  "Django Developer": "djangoDev",
  "Spring Boot Developer": "springbootDev",
  "MERN Developer": "mernDev",
  "MEAN Developer": "meanDev"
};

// POST /analyze (protected)
router.post("/", authMiddleware, async (req, res) => {
  try {
    console.log("🔥 ANALYZE API RECEIVED BODY:", req.body);

    const { resumeText, jobRole } = req.body;

    if (!resumeText || !jobRole) {
      console.log("❌ Missing resumeText or jobRole");
      return res.status(400).json({ error: "resumeText and jobRole are required" });
    }

    // Normalize role
    const normalizedRole = roleMap[jobRole];

    if (!normalizedRole) {
      console.log("❌ Invalid job role:", jobRole);
      return res.status(400).json({ error: "Invalid job role selected" });
    }

    console.log("🔄 Normalized Job Role:", normalizedRole);

    // 1️⃣ Extract skills from resume text
    const foundSkills = extractSkills(resumeText);

    // 2️⃣ Calculate job fit score
    const { matchedSkills, missingSkills, jobFitPercentage } =
      calculateJobFit(foundSkills, normalizedRole);

    // 3️⃣ Generate missing skill suggestions
    const suggestions = generateSuggestions(missingSkills);

    // 4️⃣ Generate resume improvement suggestions
    const resumeImprovementSuggestions = generateResumeSuggestions(resumeText);

    // 5️⃣ Save to MongoDB
    const resumeRecord = new ResumeResult({
      resumeText,
      jobRole,
      foundSkills,
      matchedSkills,
      missingSkills,
      jobFitPercentage,
      suggestions,
      resumeImprovementSuggestions
    });

    await resumeRecord.save();
    console.log("💾 Saved analysis to MongoDB");

    // 6️⃣ Send response
    res.json({
      foundSkills,
      matchedSkills,
      missingSkills,
      jobFitPercentage,
      suggestions,
      resumeImprovementSuggestions
    });

  } catch (err) {
    console.log("🔥 ERROR in /analyze:", err);
    res.status(500).json({ error: "Server Error" });
  }
});

module.exports = router;
