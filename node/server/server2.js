const http = require('http');
const fs = require('fs');

const server = http.createServer((req, res) => {
    // read file using fs
    fs.readFile('index.html', 'utf8', (err, data) => {
        if (err) {
            res.writeHead(500, { 'Content-Type': 'text/plain' });
            res.end('Error reading file');
        } else {
        // send the data to the client
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(data);}
    });
});

server.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});