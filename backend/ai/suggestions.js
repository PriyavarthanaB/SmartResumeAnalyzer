function generateSuggestions(missingSkills) {
  return missingSkills.map(
    (skill) => `Consider learning or adding a project demonstrating ${skill}.`
  );
}

module.exports = generateSuggestions;
