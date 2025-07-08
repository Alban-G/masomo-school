const express = require('express');
// we create a router which will be accessed in our main entry point
const router = express.Router();

router.get('/', (req, res) => {
    res.json({
        message: 'Welcome to the Calculator API',
        instructions: 'Use POST requests to /add, /subtract, /multiply, or /divide with JSON body containing "a" and "b" for calculations.'
    });
});
router.post('/add', (req, res) => {
    // use destructuring to retrieve the values of a and b from the request body
    const { a, b } = req.body;
    if (typeof a !== 'number' || typeof b !== 'number') {
        return res.status(400).json({ error: 'Both a and b must be numbers.' });
    }
    const sum = a + b;
    res.json({ message: 'Addition successful', result: sum });
});
router.post('/subtract', (req, res) => {
    const { a, b } = req.body;
    if (typeof a !== 'number' || typeof b !== 'number') {
        return res.status(400).json({ error: 'Both a and b must be numbers.' });
    }
    const difference = a - b;
    res.json({ message: 'Subtraction successful', result: difference });
});
router.post('/multiply', (req, res) => {
    const { a, b } = req.body;
    if (typeof a !== 'number' || typeof b !== 'number') {
        return res.status(400).json({ error: 'Both a and b must be numbers.' });
    }
    const product = a * b;
    res.json({ message: 'Multiplication successful', result: product });
});
router.post('/divide', (req, res) => {
    const { a, b } = req.body;
    if (typeof a !== 'number' || typeof b !== 'number') {
        return res.status(400).json({ error: 'Both a and b must be numbers.' });
    }
    if (b === 0) {
        return res.status(400).json({ error: 'Division by zero is not allowed.' });
    }
    const quotient = a / b;
    res.json({ message: 'Division successful', result: quotient });
});

// finally we export the router so that it can be accessible in other files
module.exports = router;