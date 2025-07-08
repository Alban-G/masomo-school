/* writing stream */
const fs = require('fs');
// the write stream is used to write data to a file. it requires the file name
// and the encoding type. if the file does not exist, it will be created.
// if the file exists, it will be overwritten.
const writeStream = fs.createWriteStream('output.txt', 'utf8');
writeStream.write('Hello, welcome to node.js streams!\n');
writeStream.write('This is a write stream example.\n');
writeStream.write('We are writing data to a file using streams.\n');
writeStream.end(); // this method is used to indicate that we are done writing to the file
writeStream.on('finish', () => {
    console.log('Done writing to file!');
});
// the finish event is emitted when all data has been written to the file

// incase of an error, we can use the error event to handle it
writeStream.on('error', (err) => {
    console.error('Error writing to file:', err);
});
// the error event is emitted when there is an error writing to the file