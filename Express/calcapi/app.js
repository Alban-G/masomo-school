const express = require('express');
// import the calculator routes
const calcRoutes = require('./routes/calc');





    /* create app from express */
const app = express();
app.use(express.json());

// use the calculator routes
app.use('/api/calc', calcRoutes);

// listening to the port on the browser
app.listen(3000, () => console.log('Server is running on port 3000'));