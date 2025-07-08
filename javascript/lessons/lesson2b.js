// Array methods

//map method : we can use the map() method to create a new array with the results of calling a provided function on every element in the calling array.
let numbers = [1, 2, 3, 4, 5];
console.log("Original array: " + numbers);

// summing up the numbers in the array using map
let sum = 0;

let answer = numbers.map(n => sum = sum + n);
console.log("Mapped array: " + answer); // This will log the progress of the sum at each step
// The final sum of the numbers in the array
console.log("Sum of the numbers in the array: " + sum);


// filter method : we can use the filter() method to create a new array with all elements that pass the test implemented by the provided function.
let evenNumbers = numbers.filter(n => n % 2 === 0);
console.log("Even numbers in the array: " + evenNumbers); // This will log all even numbers from the original array
let oddNumbers = numbers.filter(n => n % 2 !== 0);
console.log("Odd numbers in the array: " + oddNumbers); // This will log all odd numbers from the original array

// Assignment:



//3. create a list of 5 countries
// use .slice() to get the first 3 countries
// use .filter() to get countries with name length greater than 5.
