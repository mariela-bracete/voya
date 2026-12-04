
require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Register API routes
const destinationRoutes = require('./routes/destinations');
app.use('/api/destinations', destinationRoutes);
const activityRoutes = require('./routes/activities');
app.use('/api/activities', activityRoutes);
const recommendationRoutes = require('./routes/recommendations');
app.use('/api/recommendations', recommendationRoutes);
const itineraryRoutes = require('./routes/itineraries');
app.use('/api/itineraries', itineraryRoutes);
const tripRoutes = require('./routes/trips');
app.use('/api/trips', tripRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
    const connected = mongoose.connection.readyState === 1;

    res.status(connected ? 200 : 503).json({
        application: 'VOYA',
        server: 'running',
        database: connected ? 'connected' : 'disconnected'
    });
});

// Connect to MongoDB and start the server
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('Successfully connected to MongoDB');

        app.listen(PORT, () => {
            console.log(`VOYA server running on http://localhost:${PORT}`);
        });
    })
    .catch((error) => {
        console.error('MongoDB connection failed:', error);
        process.exit(1);
    });
