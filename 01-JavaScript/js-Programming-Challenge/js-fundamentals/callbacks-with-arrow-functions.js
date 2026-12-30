const greetUser = (name) => {
  console.log(`Welcome, ${name}`);
};

const processGreeting = (callback) => {
  callback("Nwankpa Goodnews");
};

processGreeting(greetUser);

console.log();
console.log();

console.log(`===================================`);
console.log(`   Bank Transaction Processing`);
console.log(`===================================`);

const clientName = (name) => {
  return `Welcome, ${name}`;
};

const depositMoney = (balance, amount) => {
  return balance + amount;
};

const processTransaction = (balance, amount, callback) => {
  return callback(balance, amount);
};

const withdrawMoney = (balance, withdrawAmount) => {
  if (withdrawAmount <= balance) {
    return balance - withdrawAmount;
  } else {
    return `Insufficient funds`;
  }
};
const name = "Goodnews";
const balance = 150000;
// const amount = 10000;
const amountWithdraw = 35000;

console.log(clientName(name));

// const newBalance = processTransaction(balance, amount, depositMoney);
const remainBalance = processTransaction(
  balance,
  amountWithdraw,
  withdrawMoney,
);

console.log(`Previous Balance: ₦${balance.toLocaleString("en-NG")}`);

if (typeof remainBalance === "number") {
  console.log("Withdrawal successful!");
  console.log(`New Balance: ₦${remainBalance.toLocaleString("en-NG")}`);
} else {
  console.log(`${remainBalance.toLocaleString("en-NG")}`);
}
