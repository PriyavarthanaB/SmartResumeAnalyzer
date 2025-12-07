const skillsData = require("./skills.json");

// Function to extract skills from resume text
function extractSkills(text) {
  const foundSkills = [];
  const lowerText = text.toLowerCase();

  Object.values(skillsData).forEach((category) => {
    category.forEach((skill) => {
      if (lowerText.includes(skill.toLowerCase()) && !foundSkills.includes(skill)) {
        foundSkills.push(skill);
      }
    });
  });

  return foundSkills;
}

module.exports = extractSkills;
