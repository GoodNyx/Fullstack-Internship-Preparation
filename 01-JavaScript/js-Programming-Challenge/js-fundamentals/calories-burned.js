/*Running on a particular treadmill you burn 4.2 calories per minute. Write a program that
uses a loop to display the number of calories burned after 10, 15, 20, 25, and 30 minutes.*/

console.log(`=========================`);
console.log(`    Calories Burned`);
console.log(`=========================`);

const caloriesPerMinutes = 4.2;
const caloriesNum = [10, 15, 20, 25, 30];
let highestMinutes = caloriesNum[0];
let lowestMinutes = caloriesNum[0];

let totalCalories = 0;
for (let i = 0; i < caloriesNum.length; i++) {
  totalCalories += caloriesNum[i] * caloriesPerMinutes;
  console.log(
    `Calories burned for ${caloriesNum[i]} minutes : ${caloriesNum[i] * caloriesPerMinutes}`,
  );
  // Find the highest minutes

  if (caloriesNum[i] > highestMinutes) {
    highestMinutes = caloriesNum[i];
  }
  // Find the highest minutes
  if (caloriesNum[i] < lowestMinutes) {
    lowestMinutes = caloriesNum[i];
  }
}
const averageCalories = totalCalories / caloriesNum.length;
console.log(`=========================`);
console.log(`    CALORIES SUMMARY`);
console.log(`=========================`);

console.log(`The total number of calories burned is : ${totalCalories}.`);
console.log(
  `The average number of calories burned is : ${averageCalories} minutes.`,
);
console.log(`The highest number of minutes : ${highestMinutes} minutes.`);

console.log(`The lowest number of minutes : ${lowestMinutes} minutes.`);
