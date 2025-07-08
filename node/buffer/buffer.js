// create a buffer from a string
// A buffer is a container that stores raw binary data.
// It is used to handle binary data in Node.js, such as reading files or network streams
// A buffer is a fixed-size chunk of memory that can hold binary data.
// Buffers are used to handle binary data in Node.js, such as reading files or network streams.

const buffer = Buffer.from('Hello, world!, This is @politician'); // create a buffer from a string
// raw bytes
console.log(buffer); 
// convert buffer to string
console.log(buffer.toString()); // convert buffer to string
// convert buffer to string with utf8 encoding
console.log(buffer.toString('utf8')); // convert buffer to string with utf8 encoding
// convert buffer to string with base64 encoding
console.log(buffer.toString('base64')); // convert buffer to string with base64 encoding
// convert buffer to string with hex encoding
console.log(buffer.toString('hex')); // convert buffer to string with hex encoding
// convert buffer to string with ascii encoding
console.log(buffer.toString('ascii')); // convert buffer to string with ascii encoding
// convert buffer to string with latin1 encoding
console.log(buffer.toString('latin1')); // convert buffer to string with latin1 encoding
// convert buffer to string with binary encoding
console.log(buffer.toString('binary')); // convert buffer to string with binary encoding
// convert buffer to string with utf16le encoding
console.log(buffer.toString('utf16le')); // convert buffer to string with utf16le encoding
// convert buffer to string with ucs2 encoding
console.log(buffer.toString('ucs2')); // convert buffer to string with ucs2 encoding