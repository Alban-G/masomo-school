const fs = require('fs');
const readStream = fs.createReadStream('input1.txt', 'utf8');
const writeStream = fs.createWriteStream('copy1.txt', 'utf8');

readStream.pipe(writeStream);
console.log('File copied successfully!');