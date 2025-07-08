// create an object called subjects. use the object to store the names of subjects and their respective marks and then calculate the grade based on the marks.
let subjects = {
    Mathematics: 70,
    English: 78,
    Kiswahili: 30
};

let totalMarks = Object.values(subjects).reduce((sum, value) => sum + value, 0);

let numberOfSubjects = Object.keys(subjects).length;


let averageMarks = totalMarks / numberOfSubjects;

let grades;
if (averageMarks >= 70) {
    grades = 'A';
}
else if (averageMarks >= 60) {
    grades = 'B';
}
else if (averageMarks >= 50) {
    grades = 'C';
}
else if (averageMarks >= 40) {
    grades = 'D';
}
else {
    grades = 'F';
}
console.log("Average Marks: " + averageMarks);
console.log("Grade: " + grades);


// create a loop that is able to print numbers from 1 to 20 declaring even or odd

let number = 1

for (number; number <= 20; number++) {
    if (number % 2 === 0) {
        console.log(number + " is even number")
    } else {
        console.log(number + " is odd number")
    }
}

// create an array consisting of marks. Use the array to find average points and grade
let points = [60, 65, 45, 35, 50]

let sum = 0
let answer = points.map(n => sum = sum + n);

let avpionts = sum / points.length

let grade;
if (avpionts > 60 && avpionts <= 100) {
    grade = 'Exellent';
}
else if (avpionts >= 40 && avpionts <= 60) {
    grade = 'Average';
}
else if (avpionts >= 0 && avpionts < 40) {
    grade = 'Below Average';
}
else {
    console.log("invalid")
}

console.log(avpionts)
console.log(grade)