
require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
const path = require('node:path');
const auth = require('./routes/auth');
const allowedOrigins = process.env.NODE_ENV === 'production' ? [] :
    ['http://localhost:8080', 'http://127.0.0.1:8080'];
if (process.env.FRONTEND_ORIGIN) allowedOrigins.push(process.env.FRONTEND_ORIGIN);
app.disable('x-powered-by');
app.use(cors({ origin: allowedOrigins, credentials: true }));
app.use(['/api/auth', '/api/trips'], (req, res, next) => {
    res.set('Cache-Control', 'no-store');
    // Cross-origin browser scripts must pass our CORS preflight. Plain forms
    // cannot supply this header, even for endpoints with an empty body.
    if (!['GET', 'HEAD'].includes(req.method) && req.get('X-Voya-Request') !== '1') {
        return res.status(403).json({ message: 'Request missing the VOYA header.' });
    }
    next();
});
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
app.use('/api/auth', auth.router);
app.use('/api/trips', auth.requireUser, tripRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
    const connected = mongoose.connection.readyState === 1;

    res.status(connected ? 200 : 503).json({
        application: 'VOYA',
        server: 'running',
        database: connected ? 'connected' : 'disconnected'
    });
});

// Run the full app on one origin. Serve only public frontend files.
app.use(express.static(path.resolve(__dirname, '../frontend')));
app.use((err, req, res, next) => {
    if (res.headersSent) return next(err);
    const status = err.status === 400 || err.status === 413 ? err.status : 500;
    res.status(status).json({ message: status === 500 ? 'Server error. Please try again.' : 'Invalid request body.' });
});

async function start() {
    await mongoose.connect(process.env.MONGO_URI);
    await Promise.all(mongoose.modelNames().map(name => mongoose.model(name).init()));
    console.log('Successfully connected to MongoDB');
    app.listen(PORT, () => console.log(`VOYA server running on http://localhost:${PORT}`));
}

if (require.main === module) {
    start().catch(error => {
        console.error('Unable to start VOYA. Check the database connection and indexes.', error.name);
        process.exit(1);
    });
}
module.exports = app;
