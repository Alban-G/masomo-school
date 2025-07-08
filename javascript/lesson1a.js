// A Variable is a temporary storage location for data in a program.
// Variables can be used to store different types of data, such as numbers, strings, and objects.
// In JavaScript, variables can be declared using the `let` or `const` keywords.
// Variables can be used to store data that can change over time, such as user input or the result of a calculation.

let x = 10
console.log(x)

// Javascript Data Types.

//1. Strings : series of characters which are enclosed in quotes. The characters can be letters, numbers, symbols, or spaces. The quotes can be single quotes, double quotes, or backticks.

let statement = "Hello there, I am learning JavaScript!"
console.log(statement)
        /* to verify the type of a variable, we can use the typeof operator. */
console.log(typeof statement);

//2. Numbers : represent numeric values, which can be integers or floating-point numbers. Numbers can be used in mathematical operations such as addition, subtraction, multiplication, and division.
let mynumber = 38
const pi = 3.142

console.log(mynumber)
console.log(typeof mynumber);
console.log(typeof pi);

//3. Booleans : represent a logical value/entity, which can be either true or false. Booleans are often used in conditional statements to control the flow of a program.
let isLearning = true;
console.log(isLearning);                                                                                          
console.log(typeof isLearning);

let isFinished = false;
console.log(isFinished);
console.log(typeof isFinished);

//4. BigInt : represent integers larger than the maximum safe integer in JavaScript. BigInts are created by appending 'n' to the end of an integer literal or by using the BigInt() constructor.
let bigNumber = 1234567890123456789012345678901234567890n;
console.log(bigNumber);
console.log(typeof bigNumber);

//5. Undefined : represents a variable that has been declared but has not been assigned a value. It is the default value of uninitialized variables.
let myVariable;
console.log(myVariable); // Output: undefined

//6. Null : represents the intentional absence of any object value. It is often used to indicate that a variable should have no value or that a value is unknown.
let myValue = null;
console.log(myValue); // Output: null
console.log(typeof myValue); // Output: object (this is a known quirk in JavaScript)