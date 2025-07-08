// importing express
const express = require('express');

// creating an express app
const app = express();

app.get('/', (req, res) => {
    res.send('Welcome to express landing page!');
});
app.get('/second', (req, res) => {
    res.send('Express second routing page!');
});

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});