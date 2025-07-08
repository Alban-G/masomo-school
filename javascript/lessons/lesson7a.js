/*OOP (object-Oriented Programming) in JavaScript  */
// Object-Oriented Programming (OOP) is a programming paradigm that uses objects to design software.
// Objects are instances of classes, which can contain properties and methods.
// In JavaScript, OOP is implemented using constructor functions or ES6 classes.
// we create a class using keyword class
class Dog { 
    // constructor method is a special method for creating and initializing an object created with a class
    // We use keyword 'constructor' to define a constructor method
    constructor(name, breed) {
        // We use '.this' to access properties and methods an instance of the class
        // 'this' refers to the instance of the class
        // Properties are variables that belong to the instance of the class
        // Methods are functions that belong to the instance of the class
        this.name = name; // property
        this.breed = breed; // property
    }
    // Method/function of the class
    bark() {
        console.log(`${this.name} says Woof!`);
    }
    // You can add more methods to the class
    // For example, a method to get the dog's breed
    getBreed() {
        console.log(`${this.name} is a ${this.breed}.`);
    }
}

// Creating an object/instance of the class
let myDog = new Dog('Buddy', 'Golden Retriever');
myDog.bark(); // Output: Buddy says Woof!
myDog.getBreed(); // Output: Buddy is a Golden Retriever.

// We can also create multiple instances of the class
let anotherDog = new Dog('Max', 'Labrador');
anotherDog.bark(); // Output: Max says Woof!
anotherDog.getBreed(); // Output: Max is a Labrador.
let thirdDog = new Dog('Spike', 'Rottweiler');
thirdDog.bark(); // Output: Spike says Woof!
thirdDog.getBreed(); // Output: Spike is a Rottweiler.

// Classes can also have static methods, which are called on the class itself, not on instances of the class.
// Classes can also inherit from other classes using the 'extends' keyword

