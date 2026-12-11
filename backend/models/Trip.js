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
            },

            region: {
                type: String,
                default: 'All regions'
            },

            startDate: {
                type: String
            },

            endDate: {
                type: String
            },

            travelers: {
                type: Number,
                min: 1,
                max: 20,
                default: 2
            },

            totalBudget: {
                type: Number,
                min: 0,
                default: 3000
            }
        },

        costOverrides: {
            accommodation: {
                type: Number,
                min: 0
            },

            transport: {
                type: Number,
                min: 0
            },

            food: {
                type: Number,
                min: 0
            },

            other: {
                type: Number,
                min: 0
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