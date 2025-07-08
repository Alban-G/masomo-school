            /* functions in javascript   */
// This is a block of code that performs a specific task
// function uses keyword function and the block of code is enclosed in curly braces
// for the function to be executed, it must be called

/*1. Normal function   */
function greet() {
    console.log("Hello, World!");
}
// Calling the function
greet();

function labClass() {
    greet();
    console.log("Welcome to the lab 4!");
}
// Calling the function
labClass();

function sum() {
    let a = 60;
    let b = 30;
    let result = a + b;
    console.log("The sum of " + a + " and " + b + " is: " + result);
}
sum();

function division() {
    let n1 = 20
    let n2 =5
    let ans = n1 / n2
    console.log("The quotient of " + n1 + " and " + n2 + " is: " + ans)
}
division()


/*2. Function with parameters   */
// When calling this function, you need to pass arguments
function greetUser(name) {
    console.log("Hello, " + name + "!");
}
// Calling the function with an argument
greetUser("Alban");
greetUser("Bob");

function addition(num1, num2) {
    let result = num1 + num2;
    console.log("The sum of " + num1 + " and " + num2 + " is: " + result);
}
// when calling a function with parameters, the number of arguments must match the number of parameters
addition(10, 20);
addition(num1 = 15, num2 = 25); // You can also use named parameters

function subtract(num1, num2) {
    let result = num1 - num2;
    console.log("The difference between " + num1 + " and " + num2 + " is: " + result);
}
subtract(50, 20);


/*3. Function using destructuring   */
function studentInfo({ name, subject, cat1, cat2 }) {
    let total = cat1 + cat2;
    console.log(`${name} scored ${total} in ${subject}.`);
}
studentInfo({ name: "John", subject: "Mathematics", cat1: 60, cat2: 55 });



/*4. Arrow Function */
// Arrow functions are a more concise way to write functions in JavaScript
// They use the arrow syntax (=>) and do not have their own 'this' context
//    // Basic arrow function
const greetArrow = () => {
    console.log("Hello, World from Arrow Function!");
};
// Calling the arrow function
greetArrow();

//    // Arrow function with parameters
const greetUserArrow = (name) => {
    console.log("Hello, " + name + " from Arrow Function!");
};
// Calling the arrow function with an argument
greetUserArrow("Alice");

//    // Arrow function with multiple parameters
const additionArrow = (num1, num2) => {
    let result = num1 + num2;
    console.log("The sum of " + num1 + " and " + num2 + " is: " + result);
}
// Calling the arrow function with arguments
additionArrow(30, 40);

//    // Arrow function with destructuring
const studentInfoArrow = ({ name, subject, cat1, cat2 }) => {
    let total = cat1 + cat2;
    console.log(`${name} scored ${total} in ${subject} from Arrow Function.`);
};
// Calling the arrow function with an object
studentInfoArrow({ name: "Jane", subject: "Physics", cat1: 70, cat2: 80 });