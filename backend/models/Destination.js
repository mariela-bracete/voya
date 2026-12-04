const mongoose = require('mongoose');

const destinationSchema = new mongoose.Schema({
    id: {
        type: String,
        required: true,
        unique: true
    },
    name: {
        type: String,
        required: true
    },
    country: {
        type: String,
        required: true
    },
    region: {
        type: String,
        required: true
    },
    budget: {
        type: String,
        required: true
    },
    image: String,
    alt: String,
    imageCredit: String,
    imageSource: String,
    interests: [String],
    bestFor: String,
    description: String,
    match: String,
    areas: [String],
    estimatedCosts: {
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
    starterDays: [[String]]
}, {
    timestamps: true
});

// Indexes to support destination discovery
destinationSchema.index({ region: 1, country: 1 });
destinationSchema.index({ interests: 1 });
destinationSchema.index({ budget: 1 });

module.exports = mongoose.model(
    'Destination',
    destinationSchema
);