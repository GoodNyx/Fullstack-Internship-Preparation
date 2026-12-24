const calculateDiscount = (price, discountRate) => {
  return price * discountRate;
};

const result = calculateDiscount(5000, 0.1);
console.log(`The discount is : ₦${result.toLocaleString("en-NG")}`);

const calculateVAT = (amount) => {
  return amount * 0.075;
};
const vatResult = calculateVAT(100000);
console.log(`The vat is :₦${vatResult.toLocaleString("en-NG")}`);
