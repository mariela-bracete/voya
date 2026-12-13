const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true, select: false },
    preferences: require('./preferences'),
    favorites: { type: [String], default: [] }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
