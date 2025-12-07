// backend/routes/uploadRoute.js
const express = require("express");
const multer = require("multer");
const pdfParse = require("pdf-parse"); // fixed import
const mammoth = require("mammoth");

const router = express.Router();

// Multer memory storage
const upload = multer({ storage: multer.memoryStorage() });

// POST /api/upload
router.post("/upload", upload.single("resume"), async (req, res) => {
  if (!req.file) return res.status(400).json({ error: "No file uploaded" });

  const fileType = req.file.mimetype;
  let text = "";

  try {
    if (fileType === "application/pdf") {
      // Extract text from PDF
      const data = await pdfParse(req.file.buffer);
      text = data.text;
    } else if (
      fileType ===
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    ) {
      // Extract text from DOCX
      const result = await mammoth.extractRawText({ buffer: req.file.buffer });
      text = result.value;
    } else {
      return res
        .status(400)
        .json({ error: "Only PDF or DOCX files are allowed" });
    }

    text = text.replace(/\s+/g, " ").trim();

    res.json({
      message: "Text extracted successfully",
      fileName: req.file.originalname,
      mimeType: fileType,
      size: req.file.size,
      text,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Error extracting text" });
  }
});

module.exports = router;
