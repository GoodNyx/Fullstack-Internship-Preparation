/*A bug collector collects bugs every day for seven days. Write a program that keeps a running
total of the number of bugs collected during the five days. The loop should ask for the
number of bugs collected for each day, and when the loop is finished, the program should
display the total number of bugs collected.s*/
console.log(`=========================`);
console.log(`    Bug Collector`);
console.log(`=========================`);

const numofBugs = [34, 44, 90, 76, 81, 9, 2];
const numOfDays = numofBugs.length;
let highestBug = numofBugs[0];
let lowestBug = numofBugs[0];
let total = 0;
for (let i = 0; i < numofBugs.length; i++) {
  total += numofBugs[i];
  console.log(`Bug collected day ${i + 1}: ${numofBugs[i]}`);
  // find the highest bug collected
  if (numofBugs[i] > highestBug) {
    highestBug = numofBugs[i];
  }
  // find the lowest bug collected
  if (numofBugs[i] < lowestBug) {
    lowestBug = numofBugs[i];
  }
}
const averageBug = total / numOfDays;
console.log(`=========================`);
console.log(`    BUG SUMMARY`);
console.log(`=========================`);
console.log(
  `The total number of bug collected for ${numOfDays} days: ${total}`,
);
console.log(
  `The average number of bug collected for ${numOfDays} days: ${averageBug.toFixed(2)}`,
);
console.log(
  `The highest number of bug collected for ${numOfDays} days: ${highestBug}`,
);
console.log(
  `The lowest number of bug collected for ${numOfDays} days: ${lowestBug}`,
);
