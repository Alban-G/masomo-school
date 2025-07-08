/*           Abstraction             */
// Abstraction is a principle of OOP that allows us to hide the complex implementation details and show only the essential features of an object.
// In JavaScript, we can achieve abstraction using classes and methods.
// users only need to know how to use the methods of the class, not how they are implemented.
class CoffeeMachine {
    #PowerOn() {
        console.log(`Powering on. Heating water...`);
    }

    brewCoffee() {
        this.#PowerOn(); // private method, only accessible within the class
        console.log(`Brewing coffee ...`);
        console.log(`Coffee is ready! Enjoy your coffee.`);
    }

    cleanMachine() {
        console.log(`Cleaning the coffee machine...`);
        console.log(`Coffee machine cleaned!`);
    }
}
// Creating an instance of the CoffeeMachine class
let coffee = new CoffeeMachine();
coffee.brewCoffee();
coffee.cleanMachine();


/*           Inheritance          */
// Inheritance is a principle of OOP that allows us to create a new class based on an existing class.
// The new class inherits properties and methods from the existing class, allowing for code reuse and extension.
// Normally we have the parent/super class which is the class that is being inherited from, and the child/sub class which is the class that inherits from the parent class.

// 1. Super Class
class Animal {
    eat() {
        console.log(`This animal is eating.`);
    }
}
// 2. Sub Class
class Cat extends Animal {
    meow() {
        console.log(`The cat says Meow!`);
    }
}

let whiskers = new Cat();
whiskers.eat(); // inherited method from Animal class
whiskers.meow(); // own method


/*           Polymorphism          */
// Polymorphism is a principle of OOP that allows us to use the same method name in different classes.
// It allows methods to do different things based on the object it is acting upon.
class Bird {
    fly() {
        console.log(`The bird is flying.`);
    }
}
class Penguin extends Bird {
    fly() {
        console.log(`Penguins cannot fly.`);
    }
}
class Sparrow extends Bird {
    fly() {
        console.log(`The sparrow is flying.`);
    }
}
let penguin = new Penguin();
let sparrow = new Sparrow();
penguin.fly(); // Output: Penguins cannot fly.
sparrow.fly(); // Output: The sparrow is flying.
// We can also use polymorphism with method overriding
class Vehicle {
    start() {
        console.log(`Vehicle is starting.`);
    }
}
class Car extends Vehicle {
    start() {
        console.log(`Car is starting with a roar!`);
    }
}
class Bike extends Vehicle {
    start() {
        console.log(`Bike is starting with a vroom!`);
    }
}
let myCar = new Car();
let myBike = new Bike();
myCar.start(); // Output: Car is starting with a roar!
myBike.start(); // Output: Bike is starting with a vroom!
// Polymorphism allows us to use the same method name in different classes, and each class can have its own implementation of the method.
// This allows for flexibility and code reuse, as we can use the same method name in different classes without having to change the method name.
// In summary, OOP in JavaScript allows us to create classes, objects, and methods to model real-world entities and their behaviors.
// OOP principles such as abstraction, inheritance, and polymorphism help us to write cleaner, more maintainable code.