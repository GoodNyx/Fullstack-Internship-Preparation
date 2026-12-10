/*
Scenario
You're developing a payroll system for a company with eight employees.
The company wants to calculate employee salaries, bonuses, and total payroll expenses.

Use a for loop to:
1. Display each employee's name, monthly sales, basic salary, bonus rate, bonus amount, and total salary.
2. Calculate each employee's bonus using the company policy.
3. Calculate the company's total basic salary expense.
4. Calculate the company's total bonus expense.
5. Calculate the total payroll expense.
6. Calculate the average employee salary.
7. Count employees who achieved sales of at least ₦200,000.
8. Identify the employee with the highest monthly sales.
9. Identify the employee with the lowest monthly sales.
10. Identify the employee who received the highest bonus.*/

console.log(
  `==================================================================`,
);
console.log(`      Employee Payroll & Performance Analysis `);
console.log(
  `==================================================================`,
);
const employeeNames = [
  "Goodnews",
  "Chidera",
  "Emmanuel",
  "Amara",
  "Daniel",
  "Precious",
  "Samuel",
  "Faith",
];

const monthlySales = [
  150000, 250000, 80000, 400000, 180000, 550000, 120000, 350000,
];

const basicSalaries = [
  80000, 100000, 75000, 120000, 90000, 150000, 85000, 110000,
];
console.log(``);
console.log(
  "S/N".padEnd(6) +
    "Employee".padEnd(15) +
    "Monthly Sales".padStart(18) +
    "Basic Salary".padStart(17) +
    "Bonus Rate".padStart(12) +
    "Bonus Amount".padStart(18) +
    "Total Salary".padStart(18),
);

console.log("-".repeat(104));

let totalBasicSalary = 0;
let totalBonusExpense = 0;
let totalPayrollExpense = 0;
let employeesAbove200k = 0;

let highestSales = monthlySales[0];
let highestSalesEmployee = employeeNames[0];

let lowestSales = monthlySales[0];
let lowestSalesEmployee = employeeNames[0];

let highestBonus = 0;
let highestBonusEmployee = "";
// 1. Display each employee's name, monthly sales, basic salary, bonus rate, bonus amount, and total salary.
for (let i = 0; i < employeeNames.length; i++) {
  /*
  Monthly sales	Bonus rate
Below ₦100,000	2%
₦100,000–₦199,999	5%
₦200,000–₦399,999	10%
₦400,000 and above	15%*/
  let bonusRate;
  if (monthlySales[i] < 100000) {
    bonusRate = 0.02;
  } else if (monthlySales[i] < 200000) {
    bonusRate = 0.05;
  } else if (monthlySales[i] < 400000) {
    bonusRate = 0.1;
  } else {
    bonusRate = 0.15;
  }

  //3. Calculate the company's total basic salary expense.
  const bonusAmount = monthlySales[i] * bonusRate;
  const totalSalary = basicSalaries[i] + bonusAmount;

  totalBasicSalary += totalSalary;
  totalBonusExpense += bonusAmount;
  totalPayrollExpense += basicSalaries[i] + bonusAmount;

  console.log(
    String(i + 1).padEnd(6) +
      employeeNames[i].padEnd(15) +
      `₦${monthlySales[i].toLocaleString("en-NG")}`.padStart(18) +
      `₦${basicSalaries[i].toLocaleString("en-NG")}`.padStart(17) +
      `${bonusRate * 100}%`.padStart(12) +
      `₦${bonusAmount.toLocaleString("en-NG")}`.padStart(18) +
      `₦${totalSalary.toLocaleString("en-NG")}`.padStart(18),
  );
  console.log(
    `......................................................................................................`,
  );
}
const averageSalary = totalPayrollExpense / employeeNames.length;

console.log("\n========================================");
console.log("          COMPANY PAYROLL SUMMARY");
console.log("========================================");

console.log(`Total Basic Salary: ₦${totalBasicSalary.toLocaleString("en-NG")}`);

console.log(
  `Total Bonus Expense: ₦${totalBonusExpense.toLocaleString("en-NG")}`,
);

console.log(
  `Total Payroll Expense: ₦${totalPayrollExpense.toLocaleString("en-NG")}`,
);

console.log(
  `Average Employee Salary: ₦${averageSalary.toLocaleString("en-NG")}`,
);

console.log("\n========================================");
console.log("       EMPLOYEE PERFORMANCE SUMMARY");
console.log("========================================");

console.log(`Employees with sales >= ₦200,000: ${employeesAbove200k}`);

console.log(
  `Highest Sales: ${highestSalesEmployee} - ₦${highestSales.toLocaleString("en-NG")}`,
);

console.log(
  `Lowest Sales: ${lowestSalesEmployee} - ₦${lowestSales.toLocaleString("en-NG")}`,
);

console.log(
  `Highest Bonus: ${highestBonusEmployee} - ₦${highestBonus.toLocaleString("en-NG")}`,
);
