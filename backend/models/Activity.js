const mongoose = require('mongoose');

const activitySchema = new mongoose.Schema({
    id: {
        type: String,
        required: true,
        unique: true
    },
    destinationId: {
        type: String,
        required: true
    },
    name: {
        type: String,
        required: true
    },
    category: {
        type: String,
        required: true
    },
    duration: String,
    durationHours: {
        type: Number,
        required: true,
        min: 0
    },
    cost: {
        type: Number,
        default: null,
        min: 0
    },
    description: String,
    suggestedSlot: String,
    interests: [String],
    suitability: [String]
}, {
    timestamps: true
});

// Indexes to support personalized activity retrieval
activitySchema.index({ destinationId: 1 });
activitySchema.index({ interests: 1 });
activitySchema.index({ suitability: 1 });
activitySchema.index({ destinationId: 1, durationHours: 1 });

module.exports = mongoose.model(
    'Activity',
    activitySchema
);