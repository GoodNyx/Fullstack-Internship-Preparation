/*
Steven wants to build a very simple tip calculator for whenever he goes eating in a
restaurant. In his country, it's usual to tip 15% if the bill value is between 50 and
300. If the value is different, the tip is 20%.*/
// const tipCalculator = (billAmount) => {
let tip = 0;
if (billAmount >= 50 && billAmount <= 300) {
  tip = 0.15;
} else {
  tip = 0.2;
}
const tipAmount = billAmount * tip;
const total = tipAmount + billAmount;
return {
  bill: billAmount,
  tip: tipAmount,
  total: total,
};
const result = tipCalculator(200);

console.log(
  `Hello Steve, the bill is ₦${result.bill.toLocaleString("en-NG", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })} and the tip is ${result.tip.toLocaleString("en-NG", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })} and the total is ₦${result.total.toLocaleString("en-NG", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}.`,
);

/*

Monthly Sales Tax
A retail company must file a monthly sales tax report listing the total sales for the month,
and the amount of state and county sales tax collected. The state sales tax rate is 5 percent
and the county sales tax rate is 2.5 percent. Write a program that asks the user to enter the
total sales for the month. From this figure, the application should calculate and display the
following:
• The amount of county sales tax
• The amount of state sales tax
• The total sales tax (county plus state)*/

const countryTax = (sales) => {
  return sales * 0.025;
};

const stateTax = (sales) => {
  return sales * 0.05;
};

const monthlySales = 5000000;

const countrySalesTax = countryTax(monthlySales);
const stateSalesTax = stateTax(monthlySales);

const totalSalesTax = countrySalesTax + stateSalesTax;

console.log(`Monthly Sales: ₦${monthlySales.toLocaleString("en-NG")}`);
console.log(`Country Sales Tax: ₦${countrySalesTax.toLocaleString("en-NG")}`);
console.log(`State Sales Tax: ₦${stateSalesTax.toLocaleString("en-NG")}`);
console.log(`Total Sales Tax: ₦${totalSalesTax.toLocaleString("en-NG")}`);

/*Test Average and Grade
Write a program that asks the user to enter five test scores. The program should display a
letter grade for each score and the average test score. Write the following functions in the
program:
• calc_average—This function should accept five test scores as arguments and return
the average of the scores.

determine_grade—This function should accept a test score as an argument and return
a letter grade for the score based on the following grading scale:
Score Letter Grade
90–100     A
80–89      B
70–79      C
60–69      D
Below 60   F
*/

const calcAverage = (score1, score2, score3, score4, score5) => {
  // Calculate the total score
  const totalScore = score1 + score2 + score3 + score4 + score5;

  // Calculate the average
  const average = totalScore / 5;

  // Return the average
  return average;
};
const average = calcAverage(85, 90, 75, 60, 80);
console.log(`Average score: ${average}`);

const determineGrade = (score) => {
  if (score >= 90) {
    return "A";
  } else if (score >= 80 && score <= 89) {
    return "B";
  } else if (score >= 70 && score <= 79) {
    return "C";
  } else if (score >= 60 && score <= 69) {
    return "D";
  } else {
    return "F";
  }
};
const studName = [
  "Goodnews Nwankpa",
  "Orson Jason",
  "Naomi Okereke",
  "Joel Anderson",
  "Princess Okafor",
];
const score = [85, 90, 75, 60, 80];
console.log(
  "S/N".padEnd(15) +
    "Student Name".padEnd(15) +
    "Student Score".padEnd(15) +
    "Student Grade",
);
console.log(`..............................................................`);
for (let i = 0; i < score.length; i++) {
  const grade = determineGrade(score[i]);

  console.log(
    `${i + 1}`.padEnd(15) +
      `${studName[i]}`.padEnd(20) +
      `${score[i]}`.padEnd(15) +
      ` ${grade}`,
  );
}

console.log(`Average score: ${average}`);
const calculateSalary = (basicSalary, allowance) => basicSalary + allowance;

const calculateBonus = (monthlySales) => monthlySales * 0.1;

const resultt = calculateSalary(100000, 25000);
const bonus = calculateBonus(200000);

console.log(`Total Salary: ₦${resultt.toLocaleString("en-NG")}`);
console.log(`Bonus: ₦${bonus.toLocaleString("en-NG")}`);
