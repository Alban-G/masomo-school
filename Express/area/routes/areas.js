const express = require('express');
const router = express.Router();

// POST /api/area/rectangle
router.post('/rectangle', (req, res) => {
    const { length, width } = req.body;
    if (!length || !width) {
        return res.status(400).json({ error: 'Length and width are required' });
    }
    const area = length * width;
    res.json({ message: 'Area of rectangle calculated successfully', result: area });
});
// POST /api/area/circle
router.post('/circle', (req, res) => {
    const { radius } = req.body;
    if (!radius) {
        return res.status(400).json({ error: 'Radius is required' });
    }
    const area = Math.PI * radius * radius;
    res.json({ message: 'Area of circle calculated successfully', result: area });
});
// POST /api/area/triangle
router.post('/triangle', (req, res) => {
    const { base, height } = req.body;
    if (!base || !height) {
        return res.status(400).json({ error: 'Base and height are required' });
    }
    const area = 0.5 * base * height;
    res.json({ message: 'Area of triangle calculated successfully', result: area });
});
// POST /api/area/square
router.post('/square', (req, res) => {
    const { side } = req.body;
    if (!side) {
        return res.status(400).json({ error: 'Side length is required' });
    }
    const area = side * side;
    res.json({ message: 'Area of square calculated successfully', result: area });
});

module.exports = router;
