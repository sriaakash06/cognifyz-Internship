const router = require('express').Router();
const Entry = require('../models/Entry');
const verify = require('../middleware/auth');

// GET DATA (Protected)
router.get('/', verify, async (req, res) => {
    try {
        const entries = await Entry.find({ userId: req.user._id });
        res.json(entries);
    } catch (err) {
        res.json({ message: err });
    }
});

// POST DATA (Protected)
router.post('/', verify, async (req, res) => {
    const entry = new Entry({
        userId: req.user._id,
        content: req.body.content
    });

    try {
        const savedEntry = await entry.save();
        res.json(savedEntry);
    } catch (err) {
        res.json({ message: err });
    }
});

module.exports = router;
