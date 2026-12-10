/*Scenario
You're developing a simple electricity billing system for a power distribution company.
The company has recorded the electricity consumption of 8 customers in kilowatt-hours (kWh).
Your task is to calculate each customer's electricity bill and generate a billing report.*/
/*
Your tasks
Use a for loop to:
1. Display each customer's name,number and electricity consumption.
2. Calculate each customer's electricity bill using the tariff above.
3. Calculate the total revenue collected from all customers.
4. Calculate the average electricity bill.
5. Count how many customers consumed more than 200 units.
6. Identify the customer with the highest electricity consumption.
7. Identify the customer with the lowest electricity consumption.*/

/*Electricity tariff
The company uses the following billing rates:
Electricity consumption	Rate per kWh
First 100 units	₦50
Next 100 units (101–200)	₦75
Above 200 units	₦100
*/

const customerUnits = [120, 250, 80, 300, 150, 450, 200, 350];
const customerNames = [
  "Goodnews Nwankpa",
  "Chidera Okafor",
  "Emmanuel Eze",
  "Amara Johnson",
  "Daniel Obi",
  "Precious Williams",
  "Samuel Adeyemi",
  "Faith Okonkwo",
];
let unitConsumption;
let totalRevenue = 0;
let moreThan200Units = 0;

let highestUnit = customerUnits[0];
let highestCustomerName = customerUnits[0];
let highestBill = 0;

let lowestUnit = customerUnits[0];
let lowestCustomerName = customerUnits[0];
let lowestBill = 0;
// Let extract the firstname of each customers

console.log(``);
console.log(``);
console.log(
  `==================================================================`,
);
console.log(`       ELECTRICITY BILLING REPORT`);
console.log(
  `==================================================================`,
);
console.log(
  "Serial No.".padEnd(15) +
    "Customer Name".padEnd(20) +
    "Electricity Consumption",
);
console.log(
  `------------------------------------------------------------------`,
);
for (let i = 0; i < customerNames.length; i++) {
  // const firstName = customerNames[i].split(" ")[0];
  //.split(" ") separates the name wherever it finds a space.
  //[0] extracts the first item, which is the firstname.

  // padEnd(20) adds spaces to the end of a string until it reaches 20 characters.
  // padStart(10) adds spaces to the beginning until it reaches 10 characters.
  console.log(
    `...................................................................`,
  );
  /*2. Calculate each customer's electricity bill using the tariff above.
  Electricity consumption	Rate per kWh
First 100 units	₦50
Next 100 units (101–200)	₦75
Above 200 units	₦100*/
  if (customerUnits[i] <= 100) {
    unitConsumption = customerUnits[i] * 50;
  } else if (customerUnits[i] > 100 && customerUnits[i] <= 200) {
    unitConsumption = 100 * 50 + (customerUnits[i] - 100) * 75;
  } else {
    unitConsumption = 100 * 50 + 100 * 75 + (customerUnits[i] - 200) * 100;
  }

  console.log(
    `${String(i + 1).padEnd(15)}${customerNames[i].padEnd(20)}${String(customerUnits[i]).padEnd(15)} ₦${unitConsumption.toLocaleString("en-NG")}`,
  );
  // 3 Calculate the total revenue collected from all customers.
  totalRevenue += unitConsumption;

  //5. Count how many customers consumed more than 200 units.

  if (customerUnits[i] > 200) {
    moreThan200Units++;
  }
  // 6. Identify the customer with the highest electricity consumption.
  if (customerUnits[i] > highestUnit) {
    highestUnit = customerUnits[i];
    highestCustomerName = customerNames[i];
    highestBill = unitConsumption;
  }
  if (customerUnits[i] < lowestUnit) {
    lowestUnit = customerUnits[i];
    lowestCustomerName = customerNames[i];
    lowestBill = unitConsumption;
  }
}
// 4 Calculate the average electricity bill.
const averageBill = totalRevenue / customerUnits.length;

//5. Count how many customers consumed more than 200 units.

console.log(``);
console.log(`=======================================================`);
console.log(`       SUMMARY BILLING REPORT`);
console.log(`=======================================================`);
console.log(
  `The total revenue collected from all customers: ₦${totalRevenue.toLocaleString("en-NG")}`,
);
console.log(
  `The average electricity bill: ₦${averageBill.toLocaleString("en-NG")} `,
);
console.log(
  `Customers that consumed more than 200 units: ${moreThan200Units} `,
);

console.log(
  `Customer with the highest electricity consumption: ${highestCustomerName} ${highestUnit} units  ₦${highestBill.toLocaleString("en-NG")}`,
);

console.log(
  `Customer with the lowest electricity consumption : ${lowestCustomerName}  ${lowestUnit} units ₦${lowestBill.toLocaleString("en-NG")}`,
);
