const express = require('express');
const Destination = require('../models/Destination');

const router = express.Router();

// GET /api/destinations
// Retrieve all destinations
router.get('/', async (req, res) => {
    try {
        const destinations = await Destination.find()
            .sort({ name: 1 });

        res.status(200).json(destinations);

    } catch (error) {
        console.error('Error retrieving destinations:', error);

        res.status(500).json({
            message: 'Failed to retrieve destinations'
        });
    }
});

// GET /api/destinations/:id
// Retrieve a specific destination
router.get('/:id', async (req, res) => {
    try {
        const destination = await Destination.findOne({
            id: req.params.id
        });

        if (!destination) {
            return res.status(404).json({
                message: 'Destination not found'
            });
        }

        res.status(200).json(destination);

    } catch (error) {
        console.error('Error retrieving destination:', error);

        res.status(500).json({
            message: 'Failed to retrieve destination'
        });
    }
});

module.exports = router;