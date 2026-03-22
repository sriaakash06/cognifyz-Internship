const express = require('express');
const app = express();
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');
const bodyParser = require('body-parser');

dotenv.config();

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public')); // Serve static files for frontend

// Import Routes
const authRoute = require('./routes/auth');
const dataRoute = require('./routes/data');

// Route Middlewares
app.use('/api/auth', authRoute);
app.use('/api/data', dataRoute);

// Connect to DB and Start Server
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('Connected to DB');
        app.listen(process.env.PORT, () => console.log('Server Up and Running'));
    })
    .catch(err => console.log(err));
