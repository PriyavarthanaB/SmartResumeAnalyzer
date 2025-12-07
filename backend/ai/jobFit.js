const jobs = require("./jobs.json");

function calculateJobFit(foundSkills, jobRole) {
  jobRole = jobRole.toLowerCase();   
  const requiredSkills = jobs[jobRole]?.requiredSkills || [];
  const matchedSkills = requiredSkills.filter((skill) => foundSkills.includes(skill));
  const missingSkills = requiredSkills.filter((skill) => !foundSkills.includes(skill));
  const jobFitPercentage = requiredSkills.length
    ? Math.round((matchedSkills.length / requiredSkills.length) * 100)
    : 0;

  return { matchedSkills, missingSkills, jobFitPercentage };
}

module.exports = calculateJobFit;
