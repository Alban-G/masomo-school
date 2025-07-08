// we use the http core module to create a server
const http = require('http');
const fs = require('fs');
// read file using stream
const readStream = fs.ReadStream('index.html', 'utf8')

// create server
const server = http.createServer((req, res) => {
    readStream.on('data', (data) => {
        // send the data to the client
        res.writeHead(200, { 'Content-Type': 'html' });
        res.write(data);
    });
    });
// listener for incoming requests on port 3000
server.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});