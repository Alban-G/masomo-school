// conditional statements

// if statement : it is used
/*  Syntax  if (condition){

               }     */

let age = 20;
if (age >= 18) {
    console.log("You are an adult.");
}

// if else statement : it is used to execute one block of code if a condition is true and another block of code if the condition is false.
/*  Syntax  if (condition){
               } else {
               }     */
let number = -5;
if (number >= 0) {
    console.log("The number is positive.");
}
else {
    console.log("The number is negative.");
}   

// if else if statement : it is used to test multiple conditions. If the first condition is false, it checks the next condition, and so on until it finds a true condition or reaches the end of the chain.
/*  Syntax  if (condition1){
               } else if (condition2){
               } else {
               }     */
let score = 85;
if (score >= 90) {
    console.log("Grade: A");
}
else if (score >= 80) {
    console.log("Grade: B");
}
else if (score >= 70) {
    console.log("Grade: C");
}
else if (score >= 60) {
    console.log("Grade: D");
}
else {
    console.log("Grade: F");
}

// switch statement : it is used to execute one block of code among many based on the value of a variable or expression.
/*  Syntax  switch (expression){
               case value1:
                   // code block
                   break;
               case value2:
                   // code block
                   break;
               default:
                   // code block
           }     */
let day = 3;
switch (day) {
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednesday");
        break;
    case 4:
        console.log("Thursday");
        break;
    case 5:
        console.log("Friday");
        break;
    case 6:
        console.log("Saturday");
        break;
    case 7:
        console.log("Sunday");
        break;
    default:
        console.log("Invalid day");
}
