/*
Mini-project — ATM Authentication System
Let's now build a slightly more complete version.

Your requirements:
- Display the customer's name.
- Allow a maximum of three PIN attempts.
- Retrieve PIN entries from an array.
- Display remaining attempts after an incorrect PIN.
- Grant access when the PIN is correct.
- Lock the account after three incorrect attempts.
*/

console.log(
  `==================================================================`,
);
console.log(`      ATM Authentication System `);
console.log(
  `==================================================================`,
);

const userName = "Goodnews Ikechukwu Nwankpa";
const firstName = userName.split(" ")[0];
const correctPin = 2325;
let enteredPin;
let attempts = 0;
const attemptLimit = 5;

const pinEntries = [2001, 2325, 2005, 2003, 1325];

console.log(`Hello, ${userName.split(" ")[0]}`);
console.log(`You have ${attemptLimit} login attempts.`);
do {
  console.log(`Attempt: ${attempts + 1}`);
  enteredPin = pinEntries[attempts];
  if (enteredPin === correctPin) {
    console.log(`Correct PIN! Access granted. ${firstName}`);
  } else {
    attempts++;

    console.log(`PIN ${enteredPin} is incorrect.`);
    console.log(`You have ${attemptLimit - attempts} attempts remaining.`);
  }
} while (enteredPin !== correctPin && attempts < attemptLimit);

// 5. Display final result
if (enteredPin === correctPin) {
  console.log(`Congratulations ${firstName}! You have successfully logged in.`);
} else {
  console.log("You have exhausted your login attempts. Account locked.");
}
