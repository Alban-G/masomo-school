/* Transform stream */
const fs = require('fs');
// zlib is a module that provides compression and decompression functionality
const zlib = require('zlib');

// this block performs a chained stream operation
// it reads data from a file, compresses it, and writes the compressed data to another file

const readStream = fs.createReadStream('input.txt', 'utf8');
const writeStream = fs.createWriteStream('output.txt.gz'); // output file with .gz
const gzip = zlib.createGzip(); // create a gzip transform stream
// pipe the read stream to the gzip transform stream, then pipe the gzip stream to the write stream
readStream.pipe(gzip).pipe(writeStream);
// this will read data from input.txt, compress it using gzip, and write the compressed data to output.txt.gz