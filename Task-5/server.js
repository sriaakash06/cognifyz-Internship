const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

// In-memory data store
let items = [
    { id: 1, title: "Task 5", description: "Complete API Integration", date: new Date().toISOString().split('T')[0] },
    { id: 2, title: "Review Code", description: "Check for bugs and improvements", date: new Date().toISOString().split('T')[0] }
];
let nextId = 3;

// API Endpoints

// GET /api/items - Retrieve all items
app.get('/api/items', (req, res) => {
    res.json(items);
});

// POST /api/items - Create a new item
app.post('/api/items', (req, res) => {
    const { title, description } = req.body;
    if (!title) {
        return res.status(400).json({ message: "Title is required" });
    }
    const newItem = {
        id: nextId++,
        title,
        description: description || "",
        date: new Date().toISOString().split('T')[0]
    };
    items.push(newItem);
    res.status(201).json(newItem);
});

// PUT /api/items/:id - Update an item
app.put('/api/items/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const { title, description } = req.body;

    const index = items.findIndex(i => i.id === id);
    if (index === -1) {
        return res.status(404).json({ message: "Item not found" });
    }

    if (title) items[index].title = title;
    if (description !== undefined) items[index].description = description;

    res.json(items[index]);
});

// DELETE /api/items/:id - Delete an item
app.delete('/api/items/:id', (req, res) => {
    const id = parseInt(req.params.id);
    items = items.filter(i => i.id !== id);
    res.status(204).send();
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
