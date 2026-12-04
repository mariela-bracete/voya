
/**
 * VOYA Itinerary Routes
 * API endpoint for personalized itinerary generation.
 */

const express = require('express');
const router = express.Router();

const Destination = require('../models/Destination');
const Activity = require('../models/Activity');

const {
    generateItinerary
} = require('../services/itinerary');

// POST /api/itineraries/generate
router.post('/generate', async (req, res) => {
    try {
        const {
            destinationId,
            interests = [],
            travelGroup = 'None',
            tripPace = 'Balanced',
            budget = 'Any'
        } = req.body || {};

        // Validate destination ID
        if (
            typeof destinationId !== 'string' ||
            !destinationId.trim()
        ) {
            return res.status(400).json({
                message: 'A valid destinationId is required'
            });
        }

        // Validate interests
        if (
            !Array.isArray(interests) ||
            !interests.every(
                interest => typeof interest === 'string'
            )
        ) {
            return res.status(400).json({
                message: 'Interests must be an array of strings'
            });
        }

        // Validate travel group
        const validTravelGroups = [
            'None',
            'Solo',
            'Couple',
            'Family',
            'Friends'
        ];

        if (!validTravelGroups.includes(travelGroup)) {
            return res.status(400).json({
                message: 'Invalid travel group',
                validOptions: validTravelGroups
            });
        }

        // Validate trip pace
        const validTripPaces = [
            'Relaxed',
            'Balanced',
            'Packed'
        ];

        if (!validTripPaces.includes(tripPace)) {
            return res.status(400).json({
                message: 'Invalid trip pace',
                validOptions: validTripPaces
            });
        }

        // Validate budget
        const validBudgets = [
            'Any',
            'Value',
            'Moderate',
            'Premium'
        ];

        if (!validBudgets.includes(budget)) {
            return res.status(400).json({
                message: 'Invalid budget preference',
                validOptions: validBudgets
            });
        }

        // Retrieve selected destination from MongoDB
        const destination = await Destination.findOne({
            id: destinationId.trim()
        }).lean();

        if (!destination) {
            return res.status(404).json({
                message: 'Destination not found'
            });
        }

        // Retrieve activities for selected destination
        const activities = await Activity.find({
            destinationId: destination.id
        }).lean();

        // Generate personalized itinerary
        const itinerary = generateItinerary(
            destination,
            activities,
            {
                interests,
                travelGroup,
                tripPace,
                budget
            }
        );

        return res.status(200).json(itinerary);

    } catch (error) {
        console.error(
            'Error generating itinerary:',
            error
        );

        return res.status(500).json({
            message: 'Failed to generate itinerary'
        });
    }
});

module.exports = router;
