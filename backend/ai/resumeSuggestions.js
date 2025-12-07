// List of action verbs for tech resumes
const actionVerbs = [
  "Developed", "Implemented", "Designed", "Built", "Optimized", "Managed",
  "Created", "Led", "Enhanced", "Automated", "Tested", "Analyzed"
];

// Function to suggest improvements
function generateResumeSuggestions(resumeText) {
  const suggestions = [];
  const lowerText = resumeText.toLowerCase();

  // 1️⃣ Action verbs check
  const hasVerb = actionVerbs.some(v => lowerText.includes(v.toLowerCase()));
  if (!hasVerb) {
    suggestions.push(
      "Add strong action verbs like Developed, Implemented, Designed to describe your projects."
    );
  } else {
    suggestions.push("Great use of action verbs! Make sure each bullet point starts with one.");
  }

  // 2️⃣ Quantifiable achievements check
  const numberRegex = /\d+/;
  if (!numberRegex.test(resumeText)) {
    suggestions.push(
      "Include quantifiable achievements with numbers to highlight impact (e.g., 'Improved performance by 30%')."
    );
  } else {
    suggestions.push("You have some quantifiable achievements. Ensure all major accomplishments are highlighted with metrics.");
  }

  // 3️⃣ Paragraph length check
  const wordCount = resumeText.split(/\s+/).length;
  if (wordCount > 800) {
    suggestions.push("Your resume is long. Consider shortening paragraphs and keeping it concise.");
  } else if (wordCount < 200) {
    suggestions.push("Your resume is very short. Make sure to include all relevant skills and experiences.");
  }

  // 4️⃣ Check for key sections
  const sections = ["projects", "skills", "education", "experience", "certifications", "summary", "objective"];
  sections.forEach(sec => {
    if (!lowerText.includes(sec)) {
      suggestions.push(`Consider adding a '${sec.charAt(0).toUpperCase() + sec.slice(1)}' section if missing.`);
    }
  });

  // 5️⃣ Formatting suggestions
  if (!resumeText.includes("\n\n")) {
    suggestions.push("Add spacing between sections for better readability.");
  }

  if (!resumeText.includes("- ") && !resumeText.includes("* ")) {
    suggestions.push("Use bullet points to make your resume easier to scan.");
  }

  // 6️⃣ Fallback suggestion if no major issues
  if (suggestions.length === 0) {
    suggestions.push("Your resume looks good! Keep it clear, concise, and tailored for the job role.");
  }

  return suggestions;
}

module.exports = generateResumeSuggestions;
