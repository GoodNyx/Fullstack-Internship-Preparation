// /*
// Kilometer Converter
// Write a program that asks the user to enter a distance in kilometers, and then converts that
// distance to miles. The conversion formula is as follows:
// Miles = Kilometers x 0.6214*/

// console.log(
//   `==================================================================`,
// );
// console.log(`     Kilometer Converter `);
// console.log(
//   `==================================================================`,
// );
// function distanceMiles(kilometers) {
//   return kilometers * 0.6214;
// }
// let result = distanceMiles(23);
// console.log(`The distance in miles is ${result}  mi`);

// console.log(``);
// /*
// Many financial experts advise that property owners should insure their homes or buildings
// for at least 80 percent of the amount it would cost to replace the structure. Write a program
// that asks the user to enter the replacement cost of a building and then displays the
// minimum amount of insurance he or she should buy for the property.*/

// console.log(
//   `==================================================================`,
// );
// console.log(`     How Much Insurance? `);
// console.log(
//   `==================================================================`,
// );

// const costOfRepair = [5000000, 8500000, 12000000];
// function replacementCost(amount) {
//   return amount * 0.8;
// }

// for (let i = 0; i < costOfRepair.length; i++) {
//   const insurance = replacementCost(costOfRepair[i]);
//   console.log(
//     `The minimum amount of insurance for ₦${costOfRepair[i].toLocaleString("en-NG")} is ₦${insurance.toLocaleString("en-NG")}`,
//   );
// }
// console.log(``);

// /*
// Write a program that asks the user to enter the monthly costs for the following expenses
// incurred from operating his or her automobile: loan payment, insurance, gas, oil, tires, and
// maintenance. The program should then display the total monthly cost of these expenses,
// and the total annual cost of these expenses.*/
// console.log(
//   `==================================================================`,
// );
// console.log(`     Automobile Costs `);
// console.log(
//   `==================================================================`,
// );
// function monthlyCosts(loanPayment, insurance, gas, oil, tires, maintenance) {
//   return loanPayment + insurance + gas + oil + tires + maintenance;
// }
// const totalMonthlyCost = monthlyCosts(
//   139000,
//   5900,
//   18700,
//   18000,
//   100000,
//   50000,
// );
// const totalAnnualCost = totalMonthlyCost * 12;

// console.log(
//   `The monthly cost for your automobile is ₦${totalMonthlyCost.toLocaleString("en-NG")} and annual cost is ₦${totalAnnualCost.toLocaleString("en-NG")} `,
// );

// console.log(``);
// /*An organisation wants to calculate the total salary expenditure for its employees.
// Your requirements:
// 1. Create a function called calculateTotalSalary().
// 2. Accept the salaries as an array parameter.
// 3. Use a for loop inside the function.
// 4. Calculate and return the total salary.
// 5. Calculate the average salary outside the function.
// 6. Display the total and average using toLocaleString("en-NG").
//  */

// console.log(
//   `==================================================================`,
// );
// console.log(`     Employee Salary Calculator`);
// console.log(
//   `==================================================================`,
// );

// const salaries = [80000, 120000, 150000, 200000, 250000];
// salaries.push(500000, 600000);

// function calculateTotalSalary(salaryExpenditure) {
//   let totalSalary = 0;
//   for (let i = 0; i < salaryExpenditure.length; i++) {
//     totalSalary += salaryExpenditure[i];
//   }
//   return totalSalary;
// }

// const salary = calculateTotalSalary(salaries);
// const salaryAverage = salary / salaries.length;
// console.log(`.........................`);
// console.log(`Total salary: ₦${salary.toLocaleString("en-NG")}`);
// console.log(`Average salary: ₦${salaryAverage.toLocaleString("en-NG")}`);
// console.log(`.........................`);
// console.log(``);
// function calculateBonus(salary) {
//   // Note the parameter salary is the first function written above
//   let bonusRate;
//   if (salary < 100000) {
//     bonusRate = 0.05;
//   } else if (salary < 200000) {
//     bonusRate = 0.1;
//   } else {
//     bonusRate = 0.15;
//   }

//   return bonusRate * salary;
// }

// // Combine both functions
// console.log(
//   "Employee".padEnd(20) +
//     "Salary".padEnd(20) +
//     "Bonus".padEnd(20) +
//     "Total Salary",
// );
// let totalBonus = 0;
// for (let i = 0; i < salaries.length; i++) {
//   let finalSalary = 0;
//   const bonus = calculateBonus(salaries[i]);
//   totalBonus += bonus;
//   finalSalary = salaries[i] + bonus;
//   console.log(
//     `.........................................................................`,
//   );
//   console.log(
//     `Employee ${i + 1}`.padEnd(20) +
//       `₦${salaries[i].toLocaleString("en-NG")}`.padEnd(20) +
//       `₦${calculateBonus(salaries[i]).toLocaleString("en-NG")}`.padEnd(20) +
//       `₦${finalSalary.toLocaleString("en-NG")}`,
//   );
// }
// console.log(
//   `Total bonus for the month is: ₦${totalBonus.toLocaleString("en-NG")}`,
// );

// function calculateAge(birthYear, currentYear) {
//   return (age = currentYear - birthYear);
// }

// const studentAge = calculateAge(2004, 2026);

// console.log(studentAge);

// // ==========================================
// //       CUSTOMER INVOICE CALCULATOR
// // ==========================================

// // Product details
// const items = ["Laptop Bag", "Keyboard", "Mouse"];
// const prices = [25000, 15000, 8000];
// const quantities = [2, 3, 2];

// // Invoice configuration
// const VAT_RATE = 0.075;

// // ==========================================
// //             CALCULATION FUNCTIONS
// // ==========================================

// // Calculate the subtotal for an item
// function calculateSubtotal(price, quantity) {
//   return price * quantity;
// }

// // Calculate VAT based on the subtotal
// function calculateVAT(subtotal) {
//   return subtotal * VAT_RATE;
// }

// // Calculate the final payment, including VAT
// function calculateFinalAmount(subtotal, vat) {
//   return subtotal + vat;
// }

// // ==========================================
// //              INVOICE DISPLAY
// // ==========================================

// console.log("\n==========================================");
// console.log("          CUSTOMER INVOICE");
// console.log("==========================================\n");

// // Table headings
// console.log(
//   "S/N".padEnd(6) +
//     "Item".padEnd(18) +
//     "Unit Price".padStart(16) +
//     "Quantity".padStart(12) +
//     "Subtotal".padStart(16) +
//     "VAT".padStart(14) +
//     "Total".padStart(16),
// );

// console.log("-".repeat(98));

// // Initialize invoice accumulators
// let totalSubtotal = 0;
// let totalVAT = 0;
// let grandTotal = 0;

// // Process each item
// for (let i = 0; i < items.length; i++) {
//   const subtotal = calculateSubtotal(prices[i], quantities[i]);
//   const vat = calculateVAT(subtotal);
//   const finalPayment = calculateFinalAmount(subtotal, vat);

//   // Display item details
//   console.log(
//     `${i + 1}`.padEnd(6) +
//       items[i].padEnd(18) +
//       `₦${prices[i].toLocaleString("en-NG")}`.padStart(16) +
//       `${quantities[i]}`.padStart(12) +
//       `₦${subtotal.toLocaleString("en-NG")}`.padStart(16) +
//       `₦${vat.toLocaleString("en-NG")}`.padStart(14) +
//       `₦${finalPayment.toLocaleString("en-NG")}`.padStart(16),
//   );

//   // Update invoice totals
//   totalSubtotal += subtotal;
//   totalVAT += vat;
//   grandTotal += finalPayment;
// }

// // ==========================================
// //              INVOICE SUMMARY
// // ==========================================

// console.log("-".repeat(98));
// console.log("\n              INVOICE SUMMARY");
// console.log("------------------------------------------");

// console.log(
//   "Total Subtotal:".padEnd(22) + `₦${totalSubtotal.toLocaleString("en-NG")}`,
// );

// console.log(
//   "Total VAT (7.5%):".padEnd(22) + `₦${totalVAT.toLocaleString("en-NG")}`,
// );

// console.log("------------------------------------------");

// console.log(
//   "GRAND TOTAL:".padEnd(22) + `₦${grandTotal.toLocaleString("en-NG")}`,
// );

// console.log("==========================================");
// console.log("       Thank you for your purchase!");
// console.log("==========================================");

// const calculateArea = function (length, width) {
//   return length * width;
// };

// console.log(`The area is ${calculateArea(500, 2)}`);

/*Employee Salary Calculator
Let's apply function expressions to a real-world business scenario.

A company wants to calculate employees' total salaries, including their allowances.

Your task: Create a function expression called calculateSalary.

Requirements:
- Accept basicSalary and allowance as parameters.
- Add both values.
- Return the total salary.
- Call the function for three employees.
- Display each employee's name and formatted total salary.
Monthly sales	Bonus rate
Below ₦100,000	2%
₦100,000–₦199,999	5%
₦200,000–₦399,999	10%
₦400,000 and above	15%
*/

// ================================================
//       EMPLOYEE SALARY & BONUS CALCULATOR
// ================================================

// Employee information
const employees = ["Goodnews", "Chidera", "Emmanuel", "Amara"];

const monthlySales = [80000, 150000, 250000, 500000];

const salaries = [100000, 120000, 90000, 145000];

const allowances = [25000, 30000, 15000, 65000];

// ================================================
//               CALCULATION FUNCTIONS
// ================================================

// Calculate employee's total salary
const calculateSalary = function (basicSalary, allowance) {
  return basicSalary + allowance;
};

// Calculate employee's bonus based on monthly sales
const calculateBonus = function (sales) {
  let bonusRate = 0;

  if (sales < 100000) {
    bonusRate = 0.02;
  } else if (sales < 200000) {
    bonusRate = 0.05;
  } else if (sales < 400000) {
    bonusRate = 0.1;
  } else {
    bonusRate = 0.15;
  }

  return sales * bonusRate;
};

// ================================================
//                 EMPLOYEE REPORT
// ================================================

console.log("\n==============================================================");
console.log("              EMPLOYEE SALARY & BONUS REPORT");
console.log("==============================================================\n");

// Display table headings
console.log(
  "S/N".padEnd(6) +
    "Employee".padEnd(15) +
    "Basic Salary".padStart(17) +
    "Allowance".padStart(15) +
    "Total Salary".padStart(17) +
    "Monthly Sales".padStart(18) +
    "Bonus".padStart(15),
);

console.log("-".repeat(103));

// Process employee records
for (let i = 0; i < employees.length; i++) {
  const totalSalary = calculateSalary(salaries[i], allowances[i]);
  const bonusAmount = calculateBonus(monthlySales[i]);

  console.log(
    `${i + 1}`.padEnd(6) +
      employees[i].padEnd(15) +
      `₦${salaries[i].toLocaleString("en-NG")}`.padStart(17) +
      `₦${allowances[i].toLocaleString("en-NG")}`.padStart(15) +
      `₦${totalSalary.toLocaleString("en-NG")}`.padStart(17) +
      `₦${monthlySales[i].toLocaleString("en-NG")}`.padStart(18) +
      `₦${bonusAmount.toLocaleString("en-NG")}`.padStart(15),
  );
}

console.log("-".repeat(103));
console.log("\n              END OF EMPLOYEE REPORT");
console.log("==============================================================");
