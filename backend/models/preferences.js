// Shared by a traveler profile and the snapshot on each saved trip.
module.exports = {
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
};
