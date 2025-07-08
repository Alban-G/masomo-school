/* piping */
//file system module
const fs = require('fs');
// create a read stream from the input
const readStream = fs.createReadStream('input.txt', 'utf8');
// create a write stream to the output
const writeStream = fs.createWriteStream('copy.txt', 'utf8');
// pipe the read stream to the write stream
readStream.pipe(writeStream);
// this will read data from input.txt and write it to copy.txt
// the pipe method is used to connect the read stream to the write stream
// it automatically handles the flow of data between the two streams
console.log('File copied successfully!');