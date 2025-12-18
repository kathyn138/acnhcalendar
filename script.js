const fs = require("fs");
const path = require("path");

const villagers = [
  "Rooney",
  "Annalise",
  "Claude",
  "Robin",
  "Carrie",
  "Kyle",
  "Buzz",
  "Eloise",
  "Becky",
  "Tom",
  "Sterling",
  "Lucha",
  "Bianca",
  "Freya",
  "Chadder",
  "Gabi",
  "Cousteau",
  "Fang",
  "Chief",
  "Rudy",
  "Blanche",
  "Quillson",
  "Ken",
  "Chabwick",
  "Ruby",
  "Pashmina",
  "Goldie",
  "Bella",
  "Murphy",
  "Hugh",
  "Marcel"
];



// Paths
const calendarDir = __dirname;
const monthDir = path.join(calendarDir, "dec");
const calPicsDir = path.join(__dirname, "..", "cal-pics");

// Read all files in cal-pics
const imageFiles = fs.readdirSync(calPicsDir);

villagers.forEach((villager, index) => {
  // Find the image that matches the villager name
  const matchingFile = imageFiles.find(file =>
    file.toLowerCase().includes(villager.toLowerCase())
  );

  if (!matchingFile) {
    console.warn(`⚠️ No image found for villager: ${villager}`);
    return;
  }

  const oldPath = path.join(calPicsDir, matchingFile);

  // Keep original extension
  const ext = path.extname(matchingFile);
  const newFileName = `${index + 1}${ext}`;
  const newPath = path.join(monthDir, newFileName);

  // Move + rename file
  fs.renameSync(oldPath, newPath);

  console.log(`✅ Moved ${matchingFile} → ${newFileName}`);
});
