/*
Write a program that asks the user to enter the amount that he or she has budgeted for
a month. A loop should then prompt the user to enter each of his or her expenses for the
month and keep a running total. When the loop finishes, the program should display the
amount that the user is over or under budget.
*/

console.log(`=================================`);
console.log(`       Budget Analysis`);
console.log(`=================================`);
console.log(``);

const monthlyBudget = 500000;
const itemPurchase = [
  "Jeans",
  "T-shirt",
  "Groceries",
  "Subscription",
  "Transport",
  "Feeding",
];
const itemPrice = [150000, 100000, 50000, 25000, 150000, 100000];
let total = 0;

console.log(`Item       |     Price  (₦)`);
console.log(`------------------------------`);
for (let i = 0; i < itemPurchase.length; i++) {
  total += itemPrice[i];

  console.log(
    `Item ${i + 1}: ${itemPurchase[i]} => ₦${itemPrice[i].toLocaleString("en-NG")}`,
  );
}

if (total > monthlyBudget) {
  console.log(
    `Over Budget:₦${(total - monthlyBudget.toFixed(2)).toLocaleString("en-NG")} overage`,
  );
} else if (total < monthlyBudget) {
  console.log(
    `Under Budget:You have ₦${(monthlyBudget - total.toFixed(2)).toLocaleString("en-NG")} balance.`,
  );
} else {
  console.log(`Exactly on budget:₦${total - monthlyBudget}`);
}

console.log(`The total is : ₦${total.toLocaleString("en-NG")}`);
