// Assignment : 


// create two objects of a player and a car.
let player = {
    name: "Lionel Messi",
    age: 36,
    team: "Inter Miami",
    position: "Forward"
};
let car = {
    make: "Tesla",
    model: "Model S",
    year: 2022,
    color: "Red"
};


// create an object product with properties id, name, cost, quantity and description. Use the destructuring to extract and log them
let product = {
    id: 101,
    name: "Laptop",
    cost: 1200,
    quantity: 50,
    description: "High-performance laptop with 16GB RAM and 512GB SSD."
};
let { id, name, cost, quantity, description } = product;
console.log("Product ID: " + id);
console.log("Product Name: " + name);
console.log("Product Cost: $" + cost);
console.log("Product Quantity: " + quantity);
console.log("Product Description: " + description);



// Step 1: Create a list of 5 countries
// Step 2: Use .slice() to get a portion of the list
// Step 3: Use .filter() to get countries with names longer than 5 characters
let countries = ["Kenya", "Uganda", "Tanzania", "Rwanda", "Burundi"];
let slicedCountries = countries.slice(0, 3); // Get the first 3 countries
let filteredCountries = countries.filter(country => country.length > 5); // Get countries with names longer than 5 characters
console.log("Sliced Countries: " + slicedCountries); // Output: ["Kenya", "Uganda", "Tanzania"]
console.log("Filtered Countries: " + filteredCountries); // Output: ["Uganda", "Tanzania"]

//1. Create an array of five numbers. Use map to double them and filter to extract numbers greater than 5
let numbersArray = [1, 2, 3, 4, 5];
let doubledNumbers = numbersArray.map(num => num * 2); // Double each number
let filteredNumbers = doubledNumbers.filter(num => num > 5); // Extract numbers greater than 5
console.log("Doubled Numbers: " + doubledNumbers); // Output: [2, 4, 6, 8, 10]
console.log("Filtered Numbers (greater than 5): " + filteredNumbers); // Output: [6, 8, 10]



//2. Use .map() function/method to convert an array of prices to prices with 16% value added tax VAT and show the final cost.
let prices = [100, 200, 300, 400, 500];
let vatRate = 0.16; // 16% VAT
let pricesWithVAT = prices.map(price => price + (price * vatRate)); // Calculate final cost with VAT
console.log("Prices with 16% VAT: " + pricesWithVAT); // Output: [116, 232, 348, 464, 580]


