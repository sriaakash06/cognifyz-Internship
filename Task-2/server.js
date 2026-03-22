const express = require('express');
const bodyParser = require('body-parser');
const app = express();
const port = 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.set('view engine', 'ejs');

// Temporary in-memory storage
const storedData = [];

// Routes
app.get('/', (req, res) => {
    res.render('index', { error: null, success: null });
});

app.post('/submit', (req, res) => {
    const { name, email, password, age, terms } = req.body;
    
    // Server-side validation
    let errors = [];
    
    if (!name || name.trim() === '') {
        errors.push("Name is required.");
    }
    
    if (!email || !email.includes('@') || !email.includes('.')) {
        errors.push("Valid email is required.");
    }
    
    if (!password || password.length < 8) {
        errors.push("Password must be at least 8 characters long.");
    }
    
    if (!age || isNaN(age) || age < 18) {
        errors.push("You must be at least 18 years old.");
    }
    
    if (!terms) {
        errors.push("You must accept the terms and conditions.");
    }

    if (errors.length > 0) {
        // Return errors to the form
        return res.render('index', { error: errors.join(' '), success: null });
    }

    // Storage
    const newData = {
        name,
        email,
        age,
        timestamp: new Date()
    };
    storedData.push(newData);
    
    console.log('New valid submission stored:', newData);

    // Success response
    res.render('index', { error: null, success: "Form submitted successfully!" });
});

app.get('/data', (req, res) => {
    res.json(storedData);
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
