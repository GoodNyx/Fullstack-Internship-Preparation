/*A customer has ₦50,000 in their account and wants to withdraw ₦10,000 repeatedly until they can no longer afford another withdrawal.

Requirements:
1. Start with a balance of ₦50,000.
2. Set the withdrawal amount to ₦10,000.
3. Use a while loop to check whether the balance is sufficient.
4. Display a successful withdrawal message each time.
5. Subtract ₦10,000 from the balance after each withdrawal.
6. When the loop ends, display the remaining balance.*/

console.log(
  `==================================================================`,
);
console.log(`      ATM Withdrawal System `);
console.log(
  `==================================================================`,
);

let currentBalance = 50000;
let withdrawalAmount = 10000;

while (currentBalance >= withdrawalAmount) {
  currentBalance -= withdrawalAmount;

  console.log(
    `Withdrawal of ₦${withdrawalAmount.toLocaleString("en-NG")} successful. Current balance ₦${currentBalance.toLocaleString("en-NG")}`,
  );
}

console.log("Insufficient funds!");
console.log(`Remaining balance: ₦${currentBalance.toLocaleString("en-NG")}`);

console.log(
  `==================================================================`,
);
console.log(`      Savings Account `);
console.log(
  `==================================================================`,
);
let customerName = "Goodnews Nwankpa";
let saving = 5000;
const deposit = 5000;
const targetSaving = 30000;
const firstName = customerName.split(" ")[0];

while (saving < targetSaving) {
  saving += deposit;
  console.log(
    `Hello, ${firstName} your current saving is: ₦${saving.toLocaleString("en-NG")}. You have ₦${(targetSaving - saving).toLocaleString("en-NG")} to meet your target.`,
  );
}
console.log(
  `Congratulations ${firstName}! Your savings target has been achieved.`,
);

/*Customer Spending Tracker
Use these starting values:
let customerBalance = 100000;
const spendingAmount = 15000;
let transactionCount = 0;


Your main while condition should check whether the customer can afford another transaction.

Hint: Inside the loop, you need to:
- Deduct ₦15,000 from the balance.
- Increase transactionCount by 1.
- Display the transaction number and remaining balance.
After the loop, display the final balance and transaction count.*/

let customerBalance = 100000;
const spendingAmount = 15000;
let transactionCount = 0;
const clientName = "Ikechukwu Nwankpa Goodnews";

console.log(
  `==================================================================`,
);
console.log(`      Customer Spending Tracker `);
console.log(
  `==================================================================`,
);
console.log(`Hello, ${clientName.split(" ")[2]}`);
while (customerBalance >= spendingAmount) {
  customerBalance -= spendingAmount;
  transactionCount += 1;

  console.log(
    `Transaction ${transactionCount}: Remaining balance ₦${customerBalance.toLocaleString("en-NG")}`,
  );
}
if (customerBalance < spendingAmount) {
  console.log(`Insufficient funds for another transaction.`);
}

console.log(
  `==================================================================`,
);
console.log(`Final Balance: ₦${customerBalance.toLocaleString("en-NG")}`);
console.log(`Successful Transactions: ${transactionCount}`);

/*while loop
A while loop checks its condition before executing the code.
If the condition is false from the beginning, the loop will not execute even once.*/
