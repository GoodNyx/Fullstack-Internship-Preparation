const employees = ["Goodnews", "Chidera", "Emmanuel", "Amara"];

const salaries = [100000, 120000, 90000, 145000];

const allowances = [25000, 30000, 15000, 65000];

const monthlySales = [80000, 150000, 250000, 500000];

// Calculate employee's total salary
const calculateSalary = (basicSalary, allowance) => {
  return basicSalary + allowance;
};

// Calculate employee's bonus based on monthly sales
const calculateBonus = (sales) => {
  let bonusRate;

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

// Company payroll accumulators
let totalBasicSalary = 0;
let totalAllowances = 0;
let totalBonus = 0;
let totalSalary = 0;
let totalPayroll = 0;
let bonusAbove10k = 0;

// Track highest bonus
let highestBonus = 0;
let highestBonusEmployee = "";

// Display report heading
console.log("==============================================================");
console.log("                 EMPLOYEE PAYROLL REPORT");
console.log("==============================================================");

console.log(
  "S/N".padEnd(6) +
    "Employee".padEnd(13) +
    "Basic Salary".padStart(16) +
    "Allowance".padStart(14) +
    "Monthly Sales".padStart(16) +
    "Total Salary".padStart(16) +
    "Bonus".padStart(13) +
    "Total Earnings".padStart(18),
);

console.log("-".repeat(112));

// Process employee records
for (let i = 0; i < employees.length; i++) {
  const salary = calculateSalary(salaries[i], allowances[i]);
  const bonus = calculateBonus(monthlySales[i]);
  const earnings = salary + bonus;

  // Calculate bonus rate for display
  let bonusRate;

  if (monthlySales[i] < 100000) {
    bonusRate = 2;
  } else if (monthlySales[i] < 200000) {
    bonusRate = 5;
  } else if (monthlySales[i] < 400000) {
    bonusRate = 10;
  } else {
    bonusRate = 15;
  }

  console.log(
    `${i + 1}`.padEnd(6) +
      employees[i].padEnd(13) +
      `₦${salaries[i].toLocaleString("en-NG")}`.padStart(16) +
      `₦${allowances[i].toLocaleString("en-NG")}`.padStart(14) +
      `₦${monthlySales[i].toLocaleString("en-NG")}`.padStart(16) +
      `₦${salary.toLocaleString("en-NG")}`.padStart(16) +
      `₦${bonus.toLocaleString("en-NG")} (${bonusRate}%)`.padStart(13) +
      `₦${earnings.toLocaleString("en-NG")}`.padStart(18),
  );

  // Update company expenses
  totalBasicSalary += salaries[i];
  totalAllowances += allowances[i];
  totalBonus += bonus;
  totalSalary += salary;
  totalPayroll += earnings;

  // Count bonuses above ₦10,000
  if (bonus > 10000) {
    bonusAbove10k++;
  }

  // Find employee with highest bonus
  if (bonus > highestBonus) {
    highestBonus = bonus;
    highestBonusEmployee = employees[i];
  }
}

// Calculate average employee earnings
const averageEarnings = totalPayroll / employees.length;

// Display company payroll summary
console.log("-".repeat(112));
console.log("\n                 COMPANY PAYROLL SUMMARY");
console.log("==============================================================");

console.log(
  `Total Basic Salary:       ₦${totalBasicSalary.toLocaleString("en-NG")}`,
);
console.log(
  `Total Allowances:          ₦${totalAllowances.toLocaleString("en-NG")}`,
);
console.log(
  `Total Salary Expenditure:  ₦${totalSalary.toLocaleString("en-NG")}`,
);
console.log(
  `Total Bonus Expenditure:   ₦${totalBonus.toLocaleString("en-NG")}`,
);
console.log(
  `Overall Payroll:           ₦${totalPayroll.toLocaleString("en-NG")}`,
);
console.log(
  `Average Employee Earnings: ₦${averageEarnings.toLocaleString("en-NG")}`,
);
console.log(`Bonuses Above ₦10,000:     ${bonusAbove10k}`);
console.log(
  `Highest Bonus:             ${highestBonusEmployee} - ₦${highestBonus.toLocaleString("en-NG")}`,
);

console.log("==============================================================");
