// import the chalk dependency
const chalk = require('chalk');
// use chalk to style the console output

console.log("my first node app");
console.log(chalk.blue('Hello world!'));
console.log(chalk.red('This is an error message!'));
console.log(chalk.bgYellow('The server is running!'));

// how to create a node application
// 1. Create a new directory for your project
// 2. Open a terminal and navigate to the project directory
// 3. Run `npm init -y` to create a package.json file


// how to install packages either globally or locally
// 4. Run `npm install chalk` to install the chalk package locally
// 5. To install a package globally, use `npm install -g <package-name>`
// 6. To run the application, use `node app.js` in the terminal


// how to configure the start script in package.json
// 7. Open the package.json file and add a "start" script under "scripts"
// 8. The "start" script should look like this: `"start": "node app.js"`
// 9. Now you can run the application using `npm start` instead of `node app.js`



// Assignment: Create a nnew node project that contains a function which is find the sum of three numbers.
// Inside, install chalk package an use it on the output
function sumOfThreeNumbers(a, b, c) {
    return a + b + c;
}
console.log(chalk.green(`The sum of 3, 5, and 7 is: ${sumOfThreeNumbers(3, 5, 7)}`));
// To run this code, save it in a file named app.js and run `npm start` in the terminal.