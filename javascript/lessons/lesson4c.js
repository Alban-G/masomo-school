// for loop : it is used to execute a block of code a specific number of times.
/*  Syntax  for (initialization; condition; increment/decrement){
               // code block
            }    
*/

for (let i = 0; i <= 5; i++) {
    console.log("Loop Number: " + i);
}

// While loop
let count = 0;
while (count < 6) {
    console.log("While Count: " + count);
    count++;
}

// break and continue statements
for (let j = 0; j < 10; j++) {
    if (j === 6) {
        break; // Exit the loop when j is 6
    }
    if (j % 2 === 0) {
        continue; // Skip even numbers
    }
    console.log("Break and Continue Example: " + j);
    
}