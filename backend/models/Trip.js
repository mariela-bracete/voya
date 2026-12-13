const mongoose = require('mongoose');

const tripSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            immutable: true,
            required: true
        },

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

        preferences: require('./preferences'),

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

// Legacy trips have no verified owner. Leave them out of the unique index.
tripSchema.index({ userId: 1, preferenceFingerprint: 1 }, {
    unique: true,
    partialFilterExpression: { userId: { $type: 'objectId' } }
});

module.exports = mongoose.model('Trip', tripSchema);