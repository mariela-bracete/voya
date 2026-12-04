
const express = require('express');
const router = express.Router();

const Activity = require('../models/Activity');

// GET /api/activities
// Retrieve all activities or filter by destination
router.get('/', async (req, res) => {
    try {
        const { destinationId } = req.query;

        const filter = {};

        if (destinationId !== undefined) {
            if (typeof destinationId !== 'string' ||
                !destinationId.trim()) {
                return res.status(400).json({
                    message: 'Invalid destination ID'
                });
            }

            filter.destinationId = destinationId.trim();
        }

        const activities = await Activity.find(filter)
            .sort({ name: 1 });

        res.status(200).json(activities);

    } catch (error) {
        console.error('Error retrieving activities:', error);

        res.status(500).json({
            message: 'Failed to retrieve activities'
        });
    }
});

// GET /api/activities/:id
// Retrieve a specific activity
router.get('/:id', async (req, res) => {
    try {
        const activity = await Activity.findOne({
            id: req.params.id
        });

        if (!activity) {
            return res.status(404).json({
                message: 'Activity not found'
            });
        }

        res.status(200).json(activity);

    } catch (error) {
        console.error('Error retrieving activity:', error);

        res.status(500).json({
            message: 'Failed to retrieve activity'
        });
    }
});

module.exports = router;
