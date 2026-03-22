const express = require('express');
const app = express();
const port = 3000;

// Set EJS as the view engine
app.set('view engine', 'ejs');

// Middleware to parse URL-encoded bodies (for form submissions)
app.use(express.urlencoded({ extended: true }));

// GET route for the home page (renders the form)
app.get('/', (req, res) => {
    res.render('index');
});

// POST route to handle form submission
app.post('/submit', (req, res) => {
    const { name, email, message } = req.body;
    // Render the result page with the submitted data
    res.render('result', { name, email, message });
});

// Start the server
app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});
