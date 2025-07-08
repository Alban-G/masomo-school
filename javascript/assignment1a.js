// Do calculations that find the difference, modulus, power of a number and subtraction of two numbers.
let x = 15;
let y = 4;

let difference = x - y;
console.log("The difference between " + x + " and " + y + " is: " + difference);

let modulus = x % y; 
console.log("The modulus of " + x + " and " + y + " is: " + modulus);

let power = x ** y;   // or you can use x ** y in modern JavaScript
console.log("The result of " + x + " raised to the power of " + y + " is: " + power);

// Research on objects, arrays, and functions such as push(), pop(), shift(), unshift(), splice(), slice(), and concat() in JavaScript.
let array = [1, 2, 3, 4, 5];
// Using push() to add an element to the end of the array
array.push(6);
console.log("Array after push: " + array);
// Using pop() to remove the last element from the array
array.pop();
console.log("Array after pop: " + array);
// Using shift() to remove the first element from the array
array.shift();
console.log("Array after shift: " + array);
// Using unshift() to add an element to the beginning of the array
array.unshift(0);
console.log("Array after unshift: " + array);
// Using splice() to remove elements from the array
array.splice(2, 1); // Removes 1 element at index 2
console.log("Array after splice: " + array);
// Using slice() to create a new array from a portion of the original array
let newArray = array.slice(1, 3); // Creates a new array from index 1 to 2
console.log("New array after slice: " + newArray);
// Using concat() to merge two arrays
let anotherArray = [7, 8, 9];
let mergedArray = array.concat(anotherArray);
console.log("Merged array after concat: " + mergedArray);
// Using forEach to iterate over the array and log each element
array.forEach(function(element) {
    console.log("Element: " + element);
});
// Using map to create a new array with each element doubled
let doubledArray = array.map(function(element) {
    return element * 2;
});
console.log("Doubled array: " + doubledArray);
