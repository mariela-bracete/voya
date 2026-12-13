
const express = require('express');
const crypto = require('crypto');
const Trip = require('../models/Trip');

const router = express.Router();

// Generate a consistent fingerprint for trip preferences
function createFingerprint(destinationId, preferences = {}) {
    const normalized = {
        destinationId,
        interests: [...new Set(
            (preferences.interests || [])
                .map(interest => interest.trim().toLowerCase())
        )].sort(),
        travelGroup: preferences.travelGroup || 'None',
        tripPace: preferences.tripPace || 'Balanced',
        budget: preferences.budget || 'Any',
        region: preferences.region || 'All regions',
        startDate: preferences.startDate || '',
        endDate: preferences.endDate || '',
        travelers: Number(preferences.travelers ?? 2),
        totalBudget: Number(preferences.totalBudget ?? 3000)
    };

    return crypto
        .createHash('sha256')
        .update(JSON.stringify(normalized))
        .digest('hex');
}

// Validate and recalculate itinerary totals
function validateItinerary(trip) {
    if (
        typeof trip.destinationId !== 'string' ||
        !trip.destinationId.trim() ||
        typeof trip.destinationName !== 'string' ||
        !trip.destinationName.trim() ||
        !Array.isArray(trip.days) ||
        trip.days.length !== 3
    ) {
        throw new Error('Invalid itinerary structure');
    }

    const preferences = trip.preferences || {};

    if (
        preferences.interests !== undefined &&
        (!Array.isArray(preferences.interests) ||
        !preferences.interests.every(i => typeof i === 'string'))
    ) {
        throw new Error('Interests must be an array of strings');
    }

    const limits = {
        Relaxed: 4,
        Balanced: 6,
        Packed: 8
    };

    const targets = {
        Relaxed: 3,
        Balanced: 5,
        Packed: 7
    };

    const pace = preferences.tripPace || 'Balanced';
    const dailyLimit = limits[pace];

    if (!dailyLimit) {
        throw new Error('Invalid trip pace');
    }

    const selectedIds = new Set();

    let totalActivities = 0;
    let totalActivityHours = 0;
    let totalActivityCost = 0;

    trip.days.forEach((day, index) => {
        if (
            !day ||
            day.day !== index + 1 ||
            !Array.isArray(day.activities)
        ) {
            throw new Error('Invalid daily itinerary');
        }

        let totalHours = 0;
        let totalCost = 0;

        for (const activity of day.activities) {
            if (
                !activity ||
                typeof activity.id !== 'string' ||
                !activity.id.trim()
            ) {
                throw new Error('Activity ID is required');
            }

            if (selectedIds.has(activity.id)) {
                throw new Error('Duplicate activity detected');
            }

            const duration = Number(activity.durationHours);
            const cost = Number(activity.cost);

            if (
                !Number.isFinite(duration) ||
                duration <= 0 ||
                !Number.isFinite(cost) ||
                cost < 0
            ) {
                throw new Error('Invalid activity duration or cost');
            }

            selectedIds.add(activity.id);

            totalHours += duration;
            totalCost += cost;
            totalActivities++;
        }

        if (totalHours > dailyLimit) {
            throw new Error(
                `Day ${day.day} exceeds the ${pace} pace limit of ${dailyLimit} hours. Choose another day or change your trip pace to accommodate more activities.`
            );
        }

        day.totalHours = totalHours;
        day.totalCost = totalCost;

        totalActivityHours += totalHours;
        totalActivityCost += totalCost;
    });

    trip.summary = {
        ...trip.summary,
        numberOfDays: 3,
        dailyHoursLimit: dailyLimit,
        targetActivities: targets[pace],
        totalActivities,
        totalActivityHours,
        totalActivityCost,
        targetMet: totalActivities >= targets[pace]
    };

    return trip;
}

// Handle API errors
function handleError(res, error) {
    if (error.code === 11000) {
        return res.status(409).json({ message: 'This trip is already saved.' });
    }
    if (
        error.name === 'ValidationError' ||
        error.name === 'CastError'
    ) {
        return res.status(400).json({
            message: error.message
        });
    }

    console.error(error);

    return res.status(500).json({
        message: 'An unexpected server error occurred'
    });
}

// POST /api/trips
// Save a new itinerary
router.post('/', async (req, res) => {
    try {
        const {
            destinationId,
            destinationName,
            tripName,
            preferences,
            costOverrides,
            summary,
            days,
            explanation,
            isCustomized
        } = req.body;

        let tripData;

        try {
            tripData = validateItinerary({
                userId: req.user._id,
                destinationId,
                destinationName,
                tripName,
                preferences: preferences || {},
                costOverrides: costOverrides || {},
                summary,
                days,
                explanation,
                isCustomized: isCustomized || false
            });
        } catch (error) {
            return res.status(400).json({
                message: error.message
            });
        }

        tripData.preferenceFingerprint = createFingerprint(
            tripData.destinationId,
            tripData.preferences
        );

        const existingTrip = await Trip.findOne({
            userId: req.user._id,
            preferenceFingerprint:
                tripData.preferenceFingerprint
        }).sort({ updatedAt: -1 });

        // Preserve an existing itinerary instead of overwriting it
        if (existingTrip) {
            return res.status(409).json({
                message: 'A trip with these preferences already exists',
                existingTrip
            });
        }

        const trip = await Trip.create(tripData);

        res.status(201).json(trip);

    } catch (error) {
        handleError(res, error);
    }
});

// GET /api/trips
// Retrieve only the signed-in traveler's trips
router.get('/', async (req, res) => {
    try {
        const trips = await Trip.find({ userId: req.user._id })
            .sort({ updatedAt: -1 });

        res.json({
            totalTrips: trips.length,
            trips
        });

    } catch (error) {
        handleError(res, error);
    }
});

// GET /api/trips/:id
// Retrieve a specific saved trip
router.get('/:id', async (req, res) => {
    try {
        const trip = await Trip.findOne({ _id: req.params.id, userId: req.user._id });

        if (!trip) {
            return res.status(404).json({
                message: 'Trip not found'
            });
        }

        res.json(trip);

    } catch (error) {
        handleError(res, error);
    }
});

// PUT /api/trips/:id
// Save user modifications to an existing itinerary
router.put('/:id', async (req, res) => {
    try {
        const trip = await Trip.findOne({ _id: req.params.id, userId: req.user._id });

        if (!trip) {
            return res.status(404).json({
                message: 'Trip not found'
            });
        }

        const allowedFields = [
            'tripName',
            'days',
            'preferences',
            'costOverrides'
        ];

        for (const field of allowedFields) {
            if (req.body[field] !== undefined) {
                trip[field] = req.body[field];
            }
        }

        let updatedData;

        try {
            updatedData = validateItinerary(trip.toObject());
        } catch (error) {
            return res.status(400).json({
                message: error.message
            });
        }

        trip.days = updatedData.days;
        trip.summary = updatedData.summary;
        trip.isCustomized = true;

        const fingerprint = createFingerprint(
            trip.destinationId,
            trip.preferences
        );

        const duplicateTrip = await Trip.findOne({
            userId: req.user._id,
            _id: { $ne: trip._id },
            preferenceFingerprint: fingerprint
        });

        if (duplicateTrip) {
            return res.status(409).json({
                message: 'Another saved trip already has these preferences',
                existingTrip: duplicateTrip
            });
        }

        trip.preferenceFingerprint = fingerprint;

        trip.markModified('days');
        trip.markModified('summary');

        await trip.save();

        res.json(trip);

    } catch (error) {
        handleError(res, error);
    }
});

// DELETE /api/trips/:id
// Delete a saved itinerary
router.delete('/:id', async (req, res) => {
    try {
        const trip = await Trip.findOneAndDelete({ _id: req.params.id, userId: req.user._id });

        if (!trip) {
            return res.status(404).json({
                message: 'Trip not found'
            });
        }

        res.json({
            message: 'Trip deleted successfully'
        });

    } catch (error) {
        handleError(res, error);
    }
});

module.exports = router;
