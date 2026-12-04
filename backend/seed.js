require('dotenv').config();

const mongoose = require('mongoose');

const Destination = require('./models/Destination');
const Activity = require('./models/Activity');

const destinations = require('./data/destinations.json');
const activities = require('./data/activities.json');

async function seedDatabase() {
    try {
        // Connect to MongoDB
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Successfully connected to MongoDB');

        // Initialize collections and indexes
        await Destination.init();
        await Activity.init();

        // Insert or update destination records
        for (const destination of destinations) {
            await Destination.updateOne(
                { id: destination.id },
                { $set: destination },
                { upsert: true, runValidators: true }
            );
        }

        console.log(
            `${destinations.length} destinations seeded`
        );

        // Insert or update activity records
        for (const activity of activities) {
            await Activity.updateOne(
                { id: activity.id },
                { $set: activity },
                { upsert: true, runValidators: true }
            );
        }

        console.log(
            `${activities.length} activities seeded`
        );

        // Verify database document counts
        const destinationCount =
            await Destination.countDocuments();

        const activityCount =
            await Activity.countDocuments();

        console.log('Database verification:');
        console.log(`Destinations: ${destinationCount}`);
        console.log(`Activities: ${activityCount}`);

        console.log('Database seeding completed successfully');

    } catch (error) {
        console.error('Database seeding failed:', error);
        process.exitCode = 1;

    } finally {
        await mongoose.disconnect();
    }
}

seedDatabase();