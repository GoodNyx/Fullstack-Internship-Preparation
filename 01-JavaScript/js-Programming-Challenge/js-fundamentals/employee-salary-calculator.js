console.log(
  `==================================================================`,
);
console.log(`     Employee Salary Calculator `);
console.log(
  `==================================================================`,
);

/*A company wants to calculate employee salaries after adding a monthly allowance.

Requirements:
- Create a function named calculateSalary.
- Declare a basic salary of ₦100,000.
- Declare an allowance of ₦25,000.
- Calculate the total salary inside the function.
- Display the employee's name and total salary.
- Call the function.*/

const employeName = "Goodnews Ikechukwu Nwankpa";
const firstName = employeName.split(" ")[0];
const basicSalary = 100000;
const basicAllowance = 25000;
function calculateSalary() {
  console.log(`Hello, ${firstName}`);
  let totalSalary = basicSalary + basicAllowance;
  console.log(`Your Basic Salary: ₦${basicSalary.toLocaleString("en-NG")}`);
  console.log(`Your Allowance: ₦${basicAllowance.toLocaleString("en-NG")}`);
  console.log(`Total Salary: ₦${totalSalary.toLocaleString("en-NG")}`);
}

calculateSalary();

/*
Stage 4: Build — Extend your salary calculator
Let's make your calculator reusable for multiple employees.

Imagine these employees:
const employeeNames = ["Goodnews", "Chidera", "Emmanuel"];
const basicSalaries = [100000, 120000, 90000];
const allowances = [25000, 30000, 15000];
Your task:
1. Call calculateSalary() three times.
2. Display each employee's name.
3. Display their basic salary and allowance.
4. Calculate and display each employee's total salary.
For now, don't introduce parameters yet. Use what you already know.

Hint: You can update the outside variables before each function call, or simply use the arrays and a for loop to display each employee's details.

After your attempt, we'll introduce one of the most important concepts in JavaScript functions: parameters and arguments.*/

const employeeNames = ["Goodnews", "Chidera", "Emmanuel"];
const basicSalaries = [100000, 120000, 90000];
const allowances = [25000, 30000, 15000];

function calculateSalary() {
  for (let i = 0; i < employeeNames.length; i++) {
    let total = basicSalaries[i] + allowances[i];

    console.log(
      `Welcome ${employeeNames[i]}. Your basic salary is ₦${basicSalaries[i].toLocaleString("en-NG")} and you allowance is ₦${allowances[i].toLocaleString("en-NG")} and total salary ₦${total.toLocaleString("en-NG")}`,
    );
  }
}

calculateSalary();

function calculateArea(length, width) {
  const area = length * width;
  console.log(`The area is:${area}`);
}

calculateArea(10, 5);
calculateArea(20, 8);

/*
Write a function called calculateDiscount.

Requirements:
- Accept price and discountPercentage as parameters.
- Calculate the discount amount.
- Return the discount amount.
- Store the returned value in a variable called discount.
- Display the discount.*/

function calculateDiscount(price, discountPercentage) {
  const discountAmount = price * (discountPercentage / 100);
  return discountAmount;
}
const discount = calculateDiscount(50000, 10);
const finalPrice = 50000 - discount;

console.log(`The discount is: ₦${discount.toLocaleString("en-NG")}`);
console.log(`The final price: ₦${finalPrice.toLocaleString("en-NG")}`);
