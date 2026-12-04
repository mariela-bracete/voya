const mongoose = require('mongoose');

const tripSchema = new mongoose.Schema(
    {
        destinationId: {
            type: String,
            required: true,
            index: true
        },

        destinationName: {
            type: String,
            required: true
        },

        tripName: {
            type: String,
            trim: true
        },

        preferences: {
            interests: {
                type: [String],
                default: []
            },

            travelGroup: {
                type: String,
                enum: [
                    'None',
                    'Solo',
                    'Couple',
                    'Family',
                    'Friends'
                ],
                default: 'None'
            },

            tripPace: {
                type: String,
                enum: [
                    'Relaxed',
                    'Balanced',
                    'Packed'
                ],
                default: 'Balanced'
            },

            budget: {
                type: String,
                enum: [
                    'Any',
                    'Value',
                    'Moderate',
                    'Premium'
                ],
                default: 'Any'
            }
        },

        summary: {
            type: mongoose.Schema.Types.Mixed,
            required: true
        },

        days: {
            type: [mongoose.Schema.Types.Mixed],
            required: true,
            validate: {
                validator: days => days.length === 3,
                message: 'A trip must contain three days'
            }
        },

        explanation: {
            type: String,
            default: ''
        },

        isCustomized: {
            type: Boolean,
            default: false
        },

        preferenceFingerprint: {
            type: String,
            index: true
        }
    },

    {
        timestamps: true
    }
);

module.exports = mongoose.model('Trip', tripSchema);