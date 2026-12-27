//Example 1

function greetUser(name) {
  console.log(`Hello, ${name}`);
  console.log(`Welcome to my javaScript tutorial.`);
}

function processCustomer(callback) {
  callback("Goodnews");
}

processCustomer(greetUser);
console.log();
console.log();
//Example 2

function addTwoNumber(num1, num2) {
  let division;

  if (num2 === 0) {
    division = "Cannot divide by zero";
  } else {
    division = num1 / num2;
  }
  return {
    Addition: num1 + num2,
    Subtraction: num1 - num2,
    Multiplication: num1 * num2,
    Division: division,
  };
}
function processOperation(callback) {
  return callback(10, 0);
}

const result = processOperation(addTwoNumber);

console.log(`Addition: ${result.Addition}`);
console.log(`Subtraction: ${result.Subtraction}`);
console.log(`Multiplication: ${result.Multiplication}`);
console.log(`Division: ${result.Division}`);
console.log();
console.log();

//Example 3
console.log(`................Goodnews Bank................`);

function displayBalance(customerName, customerBalance) {
  console.log(`Welcome, ${customerName}`);
  console.log(`Your balance: ₦${customerBalance.toLocaleString("en-NG")}`);
}

function processAccount(callback) {
  callback("Goodnews", 149994765);
}

processAccount(displayBalance);
console.log();
console.log();
//Example 4
const calculateDiscount = (price, discountRate) => {
  const discountAmount = price * discountRate;
  return discountAmount;
};

const processPurchase = (price, discountRate, callback) => {
  const discount = callback(price, discountRate);
  const finalAmount = price - discount;

  return {
    price: price,
    discount: discount,
    finalAmount: finalAmount,
  };
};

const finalResult = processPurchase(80000, 0.1, calculateDiscount);

console.log(`Original Price: ₦${finalResult.price.toLocaleString("en-NG")}`);

console.log(`Discount: ₦${finalResult.discount.toLocaleString("en-NG")}`);

console.log(
  `Final Amount: ₦${finalResult.finalAmount.toLocaleString("en-NG")}`,
);
