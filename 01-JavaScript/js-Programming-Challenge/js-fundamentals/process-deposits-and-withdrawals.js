// Process deposits and withdrawals

console.log(`===================================`);
console.log(`   Process deposits and withdrawals`);
console.log(`===================================`);

/*
Your tasks:
1. Create a depositMoney arrow function.

2. Create a withdrawMoney arrow function.
3. Use processTransaction to execute the appropriate callback.
4. Use a for loop to process all transactions.
5. Display each transaction and the updated balance.
6. Reject withdrawals when the customer has insufficient funds.
7. Calculate the total deposits and total successful withdrawals.
Important: Use if...else to determine which callback to pass based on the transaction type.*/

//1. Create a depositMoney arrow function.

const transactions = [
  { type: "deposit", amount: 50000 },
  { type: "withdrawal", amount: 25000 },
  { type: "withdrawal", amount: 200000 },
  { type: "deposit", amount: 75000 },
];

let balance = 150000;
let totalDeposits = 0;
let totalWithdrawals = 0;

const openingBalance = balance;

// Deposit function
const depositMoney = (balance, amount) => {
  return balance + amount;
};

// Withdrawal function
const withdrawMoney = (balance, amount) => {
  if (amount <= balance) {
    return balance - amount;
  } else {
    return "Insufficient funds";
  }
};

// Callback processor
const processTransaction = (balance, amount, callback) => {
  return callback(balance, amount);
};

// Process all transactions
console.log("========== BANK TRANSACTION REPORT ==========");

for (let i = 0; i < transactions.length; i++) {
  const transactionType = transactions[i].type;
  const transactionAmount = transactions[i].amount;

  console.log(`\nTransaction ${i + 1}`);
  console.log(`Type: ${transactionType}`);
  console.log(`Amount: ₦${transactionAmount.toLocaleString("en-NG")}`);

  if (transactionType === "deposit") {
    balance = processTransaction(balance, transactionAmount, depositMoney);

    totalDeposits += transactionAmount;

    console.log("Status: Successful");
  } else if (transactionType === "withdrawal") {
    const result = processTransaction(
      balance,
      transactionAmount,
      withdrawMoney,
    );

    if (typeof result === "number") {
      balance = result;
      totalWithdrawals += transactionAmount;

      console.log("Status: Successful");
    } else {
      console.log(`Status: ${result}`);
    }
  }

  console.log(`Updated Balance: ₦${balance.toLocaleString("en-NG")}`);
}

// Final account summary
console.log("\n========== ACCOUNT SUMMARY ==========");

console.log(`Opening Balance: ₦${openingBalance.toLocaleString("en-NG")}`);

console.log(`Total Deposits: ₦${totalDeposits.toLocaleString("en-NG")}`);

console.log(`Total Withdrawals: ₦${totalWithdrawals.toLocaleString("en-NG")}`);

console.log(`Closing Balance: ₦${balance.toLocaleString("en-NG")}`);

console.log("=====================================");
