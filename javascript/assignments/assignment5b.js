// create arrow function that is able to calculate simple interest. The function should take in principal, rate, and time as parameters and return the calculated interest.
const simpleInterest = (principal, rate, time) => {
    let s_i = (principal * rate * time) / 100;
  console.log(`The Simple Interest for ${principal} given is: ${s_i}`);
  console.log(`The Total Amount is: ${s_i + principal}`);
};
simpleInterest(1000, 5, 2);
// use destructuring
const calculateInterest = ({ principal, rate, time }) => {
    let s_i = (principal * rate * time) / 100;
    console.log(`The Simple Interest for ${principal} given is: ${s_i}`);
    console.log(`The Total Amount is: ${s_i + principal}`);
};
calculateInterest({ principal: 2000, rate: 3, time: 4 });