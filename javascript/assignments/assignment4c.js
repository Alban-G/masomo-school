// use if ... else if ... else to determine the cost based on distance traveled

let distance = 35;

if (distance > 0 && distance <= 5) {
    console.log("The cost is KSH 300");
}
else if (distance <= 10) {
    console.log("The cost is KSH 400");
}
else if (distance <= 20) {
    console.log("The cost is KSH 500");
}
else if (distance <= 40) {
    console.log("The cost is KSH 600 with a 10% discount");
    let cost = 600;
    let discount = cost * 0.10; // 10% discount
    let finalCost = cost - discount;
    console.log("Final cost after discount: KSH " + finalCost);
}
else {
    console.log("Invalid distance. Please enter a distance between 1 and 40 kilometers.");
}