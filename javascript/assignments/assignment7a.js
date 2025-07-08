// create a class called 'car' with properties'name', 'cc', 'color','chassis Design', 'engine Type', 'body Type', 'transmission Type', 'fuel Type', 'seating Capacity', 'price' and methods 'startEngine()', 'stopEngine()', 'accelerate()', 'brake()' and create an instance.
class Car {
    constructor(name, cc, color, chassisDesign, engineType, bodyType, transmissionType, fuelType) {
        this.name = name; // property
        this.cc = cc; // property
        this.color = color; // property
        this.chassisDesign = chassisDesign; // property
        this.engineType = engineType; // property
        this.bodyType = bodyType; // property
        this.transmissionType = transmissionType; // property
        this.fuelType = fuelType; // property
    }

   ignition() {
        console.log(`${this.name} ignition started.`);
    }

    accelerate() {
        console.log(`${this.name} is accelerating.`);
    }

    brake() {
        console.log(`${this.name} is braking.`);
    }
    hoot() {
        console.log(`${this.name} is hooting.`);
    }
    race() {
        console.log(`${this.name} is faster than you.`);
    }
}
// Creating an instance of the Car class
let myCar = new Car('Ford GT-40', 3500, 'Blue', 'Monocoque', 'V6 Twin-Turbo', 'Sports', 'Automatic', 'Petrol');
// Using the methods of the Car class
myCar.ignition(); // Output: Toyota Camry ignition started.
myCar.accelerate(); // Output: Toyota Camry is accelerating.
myCar.brake(); // Output: Toyota Camry is braking.
myCar.hoot(); // Output: Toyota Camry engine stopped.

let anotherCar = new Car('Nissan GT-R R34', 2800, 'Red', 'Coupe', 'Inline-6', 'Coupe', 'Manual', 'Petrol');
anotherCar.ignition(); // Output: Nissan GT-R R34 ignition started.
anotherCar.accelerate(); // Output: Nissan GT-R R34 is accelerating.
anotherCar.brake(); // Output: Nissan GT-R R34 is braking.
anotherCar.hoot(); // Output: Nissan GT-R R34 engine stopped.
let thirdCar = new Car('Ford Shelby Cobra', 7000, 'Black', 'Muscle', 'V8', 'Convertible', 'Manual', 'Petrol');
thirdCar.ignition(); // Output: Ford Mustang ignition started.
thirdCar.accelerate(); // Output: Ford Mustang is accelerating.
thirdCar.brake(); // Output: Ford Mustang is braking.
thirdCar.hoot(); // Output: Ford Mustang engine stopped.
let fourthCar = new Car('Chevrolet Camaro', 6200, 'Yellow', 'Muscle', 'V8', 'Coupe', 'Automatic', 'Petrol');
fourthCar.ignition(); // Output: Chevrolet Camaro ignition started.
fourthCar.accelerate(); // Output: Chevrolet Camaro is accelerating.
fourthCar.brake(); // Output: Chevrolet Camaro is braking.
fourthCar.hoot(); // Output: Chevrolet Camaro engine stopped.
let fifthCar = new Car('Dodge Charger Hellcat', 6000, 'White', 'Muscle', 'V8 Supercharged', 'Sedan', 'Automatic', 'Petrol');
fifthCar.ignition(); // Output: Dodge Charger Hellcat ignition started.
fifthCar.accelerate(); // Output: Dodge Charger Hellcat is accelerating.
fifthCar.brake(); // Output: Dodge Charger Hellcat is braking.
fifthCar.hoot(); // Output: Dodge Charger Hellcat engine stopped.
let sixthCar = new Car('BMW 507', 3200, 'Silver', 'Roadster', 'V8', 'Convertible', 'Manual', 'Petrol');
sixthCar.ignition(); // Output: BMW 507 ignition started.
sixthCar.accelerate(); // Output: BMW 507 is accelerating.
sixthCar.brake(); // Output: BMW 507 is braking.
sixthCar.hoot(); // Output: BMW 507 engine stopped.