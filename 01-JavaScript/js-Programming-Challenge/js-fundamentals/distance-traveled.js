/*
The distance a vehicle travels can be calculated as follows:
distance = speed x time
For example, if a train travels 40 miles per hour for three hours, the distance traveled is
120 miles. Write a program that asks the user for the speed of a vehicle (in miles per hour)
and the number of hours it has traveled. It should then use a loop to display the distance
the vehicle has traveled for each hour of that time period. Here is an example of the desired
output:
*/

console.log(`=================================`);
console.log(`       Distance Traveled`);
console.log(`=================================`);
console.log();

const speedMPH = 40;
const hoursTraveled = 5;

console.log(`Hour       Distance Traveled`);
console.log(`-----------------------------`);

for (let i = 1; i <= hoursTraveled; i++) {
  const distanceCovered = i * speedMPH;

  console.log(`${i}          ${distanceCovered} miles`);
}
