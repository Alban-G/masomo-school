// if else statements
// // it is used to execute one block of code if a condition is true and another block of code if the condition is false.
/*  Syntax  if (condition){
               } else {
               }     */

let age = 16;
if (age >= 18 ){
    console.log("You are an adult")
} else {
    console.log("you are a minor")
}

// loop statements
// for loop : it is used to execute a block of code a specific number of times.
/*  Syntax  for (initialization; condition; increment/decrement){
               // code block
            }    
*/

for (let i = 0; i <= 5; i++) {
    console.log("Loop Number: " + i);
}


// while loop : it is used to execute a block of code as long as a specified condition is true.
/*  Syntax  while (condition){
               // code block
            }     
*/
// It is useful when the number of iterations is not known beforehand.
// Example: Print numbers from 0 to 5
let count = 0;
while (count < 6) {
    console.log("While Count: " + count);
    count++;
}



// do while loop : it is similar to the while loop, but it guarantees that the code block will be executed at least once before checking the condition.
/*  Syntax  do {
               // code block
            } while (condition);     
*/
let num = 0;
do {
    console.log("Do While Count: " + num);
    num++;
}
while (num < 6);
// break statement : it is used to exit a loop or switch statement prematurely.
/*  Syntax  break;     */
for (let j = 0; j < 10; j++) {
    if (j === 5) {
        break; // Exit the loop when j is 5
    }
    console.log("Break Example: " + j);
}
// continue statement : it is used to skip the current iteration of a loop and move to the next iteration.
/*  Syntax  continue;     */
for (let k = 0; k < 10; k++) {
    if (k % 2 === 0) {
        continue; // Skip even numbers
    }
    console.log("Continue Example: " + k);
}

// looping through an array
let fruits = ["apple","pineapple","orange"]

for (let i = 0; i < fruits.length; i++) {
    console.log(fruits[i])
}