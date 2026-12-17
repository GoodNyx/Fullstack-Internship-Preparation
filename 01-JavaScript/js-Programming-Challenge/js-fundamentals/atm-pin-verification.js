/*Imagine an ATM system that gives a customer up to three attempts to enter their PIN.

Starting values:

let correctPin = 1234;
let enteredPin = 1111;
let attempts = 0;

Your task:
1. Use a do...while loop.
2. Display the PIN attempt number.
3. Check whether enteredPin matches correctPin.
4. If incorrect, increase attempts and simulate another attempt.
5. Stop after the correct PIN is entered or three attempts are exhausted.
6. Display an appropriate success or failure message.
Important: For now, simulate the customer's PIN entries using an array:*/

const userName = "Goodnews Ikechukwu Nwankpa";
const correctPin = 1234;
let enteredPin = 1111;
let attempts = 0;
const attemptLimit = 3;

const pinEntries = [1111, 2222, 1234];

do {
  // 1. Display customer's first name and attempt number
  console.log(`Hello, ${userName.split(" ")[0]}`);
  console.log(`Attempt: ${attempts + 1}`);

  // 2. Retrieve PIN from array
  enteredPin = pinEntries[attempts];

  // 3. Check whether PIN is correct
  if (enteredPin === correctPin) {
    console.log("Correct PIN! Access granted.");
  } else {
    // 4. Increase attempts
    attempts++;

    console.log(`PIN ${enteredPin} is incorrect.`);
    console.log(`You have ${attemptLimit - attempts} attempts remaining.`);
  }
} while (enteredPin !== correctPin && attempts < attemptLimit);

// 5. Display final result
if (enteredPin === correctPin) {
  console.log("Congratulations! You have successfully logged in.");
} else {
  console.log("You have exhausted your login attempts. Account locked.");
}
