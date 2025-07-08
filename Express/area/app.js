const express = require('express');
// import the area routes
const areaRoutes = require('./routes/areas');

const app = express();
app.use(express.json());
app.use('/api/area', areaRoutes);


module.exports = app;
// listening to the port on the browser
app.listen(3000, () => console.log('Server is running on port 3000'));