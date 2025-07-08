// Object data type in JavaScript
// An Object is a data type that organizes data into key-value pairs. Objects can contain properties and methods, allowing for more complex data structures. They are used to represent real-world entities and can be manipulated using various methods.

let student = {
    // Properties of an object
    name: "John Doe",
    age: 19,
    grade: "A",
    isEnrolled: true,
};

// Accessing properties of an object
//1. Using dot notation
console.log("The name of student is: " + student.name); // Output: John Doe
console.log("The age of student is: " + student.age); // Output: 19


//2. Using bracket notation
console.log("The grade the student got is: " + student["grade"]); // Output: A
console.log("Is the student enrolled? " + student["isEnrolled"]); // Output: true

let user = {
    username: "johndoe",
    email: "johndoe@gmail.com",
}


// Destructuring an object
let { username, email} = user;
console.log("Username: " + username); // Output: johndoe
console.log("Email: " + email); // Output:

// Assignment:
// create an object product with properties id, name, cost, quantity and description. Use the destructuring to extract and log them