
const express = require('express');
const router = express.Router();

const Destination = require('../models/Destination');
const Activity = require('../models/Activity');

const {
    rankDestinations
} = require('../services/personalization');

// POST /api/recommendations/destinations
// Generate personalized destination recommendations
router.post('/destinations', async (req, res) => {
    try {
        const {
            interests = [],
            travelGroup = 'None',
            tripPace = 'Balanced',
            budget = 'Any'
        } = req.body || {};

        // Validate user interests
        if (
            !Array.isArray(interests) ||
            !interests.every(interest => typeof interest === 'string')
        ) {
            return res.status(400).json({
                message: 'Interests must be an array of strings'
            });
        }

        // Validate travel group
        const validTravelGroups = [
            'None', 'Solo', 'Couple', 'Family', 'Friends'
        ];

        if (!validTravelGroups.includes(travelGroup)) {
            return res.status(400).json({
                message: 'Invalid travel group',
                validOptions: validTravelGroups
            });
        }

        // Validate trip pace
        const validTripPaces = [
            'Relaxed', 'Balanced', 'Packed'
        ];

        if (!validTripPaces.includes(tripPace)) {
            return res.status(400).json({
                message: 'Invalid trip pace',
                validOptions: validTripPaces
            });
        }

        // Validate budget preference
        const validBudgets = [
            'Any', 'Value', 'Moderate', 'Premium'
        ];

        if (!validBudgets.includes(budget)) {
            return res.status(400).json({
                message: 'Invalid budget preference',
                validOptions: validBudgets
            });
        }

        // Consolidate validated preferences
        const preferences = {
            interests,
            travelGroup,
            tripPace,
            budget
        };

        // Retrieve destinations and activities from MongoDB
        const [destinations, activities] = await Promise.all([
            Destination.find().lean(),
            Activity.find().lean()
        ]);

        // Apply personalization algorithm
        const recommendations = rankDestinations(
            destinations,
            preferences,
            activities
        );

        // Return ranked destinations and explanations
        res.status(200).json({
            preferences,
            totalRecommendations: recommendations.length,
            recommendations
        });

    } catch (error) {
        console.error(
            'Error generating destination recommendations:',
            error
        );

        res.status(500).json({
            message: 'Failed to generate destination recommendations'
        });
    }
});

module.exports = router;
