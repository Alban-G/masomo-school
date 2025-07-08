// Array data type
// An Array is a collection of related items that can be of any data type, including numbers, strings, objects, or even other arrays. Arrays are used to store multiple values in a single variable and can be manipulated using various methods such as push(), pop(), shift(), unshift(), splice(), slice(), and concat().

let fruits = ["apple", "banana", "orange", "grape"];
console.log(fruits[2]); // Accessing the third element of the array

        /*     Array methods in JavaScript      */
// push method : we can use the push() method to add an element to the end of the array.
fruits.push("mango");
console.log(fruits); // ["apple", "banana", "orange", "grape", "mango"] 

// slice method : we can use the slice() method to output a portion of the original array.
let someFruits = fruits.slice(1, 3); // Slicing from index 1 to 2.
console.log(someFruits); // ["banana", "orange"]

// pop method : we can use the pop() method to remove the last element from the array.
fruits.pop();
console.log(fruits); // ["apple", "banana", "orange", "grape"]

console.log("The number of items in the array is: " + fruits.length); // Output the length of the array



let cities = ["Nairobi", "Mombasa", "Kisumu", "Nakuru", "Eldoret", "Nyeri", "Meru", "Machakos", "Kakamega", "Garissa"];
console.log(cities)

// filter method : we can use the filter() method to output elements that pass a test.
let updatedCities = cities.filter(item => item != "Meru");
console.log(updatedCities); // displays all cities except "Meru"



