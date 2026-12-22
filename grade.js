// grade.js - grade for a score from 0 to 100
// Scale: A 91-100, B 81-90, C 71-80, D 61-70, E 51-60, FX 41-50, F 0-40.
// Passing score: 51.

function report(score) {
  let grade;

  if (score >= 91) {
    grade = "A";
  } else if (score >= 81) {
    grade = "B";
  } else if (score >= 71) {
    grade = "C";
  } else if (score >= 61) {
    grade = "D";
  } else if (score >= 51) {
    grade = "E";
  } else if (score >= 41) {
    grade = "FX";
  } else {
    grade = "F";
  }

  const status = score >= 51 ? "passed" : "not passed";
  console.log(`Score ${score}: grade ${grade}, ${status}`);

  switch (grade) {
    case "A":
      console.log("Excellent!");
      break;
    case "B":
      console.log("Very good.");
      break;
    case "C":
      console.log("Good.");
      break;
    case "D":
      console.log("Satisfactory.");
      break;
    case "E":
      console.log("Just enough to pass.");
      break;
    case "FX":
      console.log("Failed - you can retake the exam.");
      break;
    case "F":
      console.log("Failed - the course must be taken again.");
      break;
    default:
      console.log("Unknown grade.");
      break;
  }
}

// Boundary values: 0, 50, 51, 91, 100
const testScores = [0, 50, 51, 91, 100];
for (const s of testScores) {
  report(s);
}

