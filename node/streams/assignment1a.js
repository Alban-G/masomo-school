const fs = require('fs');
const readStream = fs.createReadStream('input1.txt', 'utf8');
readStream.on('data', (char) => {
    console.log(`Data received: \n ${char.replaceAll(" ","").length} characters\n`); // counts all characters
    console.log(`original data:\n${char.toUpperCase()}`) // converts the text to upper case
});
readStream.on('end', () => {
    console.log("Done reading file ...");
});