// we need the file system mobule
const fs = require('fs')

// we access method .createReadStream()
// this method requires one to pass actual file it should read
const readStream = fs.createReadStream('input.txt', 'utf8')
// utf8 is used to get readable text insted of raw buffer data

readStream.on('data',(chunk) => {
    console.log(`Data recieved: \n ${chunk}`)
})
// end is used to indicate that the file has been fully read.
readStream.on('end', () => {
    console.log("Done reading file ...")
})