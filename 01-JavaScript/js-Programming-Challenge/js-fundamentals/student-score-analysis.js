/*simple student performance analysis program for a school.

The school has recorded the scores of 10 students in a JavaScript array. Your task is to write a program that analyses their performance and generates a report.*/
/*Your tasks
Use a for loop to complete the following:
1. Display each student's number and score.
2. Calculate the total score.
3. Calculate the average score.
4. Count how many students passed (score of 50 or above).
5. Count how many students failed (score below 50).
6. Find the highest score.
7. Find the lowest score.*/

const studentScores = [85, 45, 72, 90, 38, 65, 55, 95, 48, 78];
let totalScore = 0;

let passedCount = 0;
let failedCount = 0;
let highestScore = studentScores[0];
let lowestScore = studentScores[0];

console.log(`=====================================`);
console.log(` STUDENT PERFORMANCE REPORT`);
console.log(`=====================================`);

// 1. Display each student's number and score.
for (let i = 0; i < studentScores.length; i++) {
  totalScore += studentScores[i];
  console.log(`Student ${i + 1}: ${studentScores[i]}`);
  //4 Count how many students passed (score of 50 or above).
  if (studentScores[i] >= 50) {
    passedCount++;
  }
  if (studentScores[i] < 50) {
    failedCount++;
  }

  if (studentScores[i] > highestScore) {
    highestScore = studentScores[i];
  }
  if (studentScores[i] < lowestScore) {
    lowestScore = studentScores[i];
  }
}
// 2. Calculate the total score.
console.log(`The Total Score is: ${totalScore}`);
//3. Calculate the average score.
const averageScore = totalScore / studentScores.length;

console.log(`The Average Score is: ${averageScore.toFixed(2)}`);
console.log(`Students passed (score of 50 or above): ${passedCount}`);
console.log(`Students failed (score below 50): ${failedCount}`);
console.log(`Higest Score: ${highestScore}`);
console.log(`Lowest Score: ${lowestScore}`);
