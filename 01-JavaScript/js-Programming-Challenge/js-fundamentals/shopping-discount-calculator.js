console.log(
  `==================================================================`,
);
console.log(`    Shopping Discount Calculator `);
console.log(
  `==================================================================`,
);

/*
A fashion store has the following discount policy:
Purchase amount	Discount
Below ₦30,000	0%
₦30,000–₦49,999	10%
₦50,000 and above	15%
Your requirements:
1. Create a function called calculateDiscount.
2. Accept purchaseAmount as a parameter.
3. Use if...else if...else to determine the discount percentage.
4. Calculate the discount amount.
5. Return the discount amount.
6. Calculate the final amount payable outside the function.
7. Display the purchase amount, discount, and final amount.*/

function calculateDiscount(purchaseAmount) {
  let discount = 0;
  if (purchaseAmount >= 50000) {
    discount = 0.15;
  } else if (purchaseAmount >= 30000) {
    discount = 0.1;
  } else {
    discount = 0;
  }
  const discountAmount = purchaseAmount * discount;
  return discountAmount;
}
const purchases = [25000, 40000, 80000];
for (let i = 0; i < purchases.length; i++) {
  const result = calculateDiscount(purchases[i]);
  const finalAmount = purchases[i] - result;

  console.log(
    `Oringinal Price of Item: ₦${purchases[i].toLocaleString("en-NG")}`,
  );
  console.log(`The Discounted Amount :₦${result.toLocaleString("en-NG")}`);
  console.log(`The Final Amount :₦${finalAmount.toLocaleString("en-NG")}`);
}
