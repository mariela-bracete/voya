
/**
 * VOYA Itinerary Service
 * Generates personalized daily itineraries based on
 * user interests, travel group and trip pace.
 */

const {
    countInterestMatches,
    matchesTravelGroup,
    getDailyHours
} = require('./personalization');

// Define target activity counts for a three-day trip
function getTargetActivityCount(tripPace) {
    const targets = {
        relaxed: 3,
        balanced: 5,
        packed: 7
    };

    const pace = String(tripPace || 'Balanced')
        .trim()
        .toLowerCase();

    return targets[pace] || 5;
}

// Rank eligible activities according to user interests
function rankActivities(activities, preferences = {}) {
    const {
        interests = [],
        travelGroup = 'None',
        tripPace = 'Balanced'
    } = preferences;

    const dailyHours = getDailyHours(tripPace);

    return activities
        .filter(activity =>
            matchesTravelGroup(activity, travelGroup)
        )
        .filter(activity =>
            Number(activity.durationHours) > 0 &&
            Number(activity.durationHours) <= dailyHours
        )
        .map(activity => ({
            ...activity,
            interestMatches: countInterestMatches(
                activity.interests || [],
                interests
            )
        }))
        .sort((a, b) => {
            // Primary criterion: interest alignment
            const interestDifference =
                b.interestMatches - a.interestMatches;

            if (interestDifference !== 0) {
                return interestDifference;
            }

            // Secondary criterion: lower activity cost
            return Number(a.cost || 0) -
                Number(b.cost || 0);
        });
}

// Generate an explanation for each selected activity
function explainActivity(activity, preferences) {
    const selectedInterests = preferences.interests || [];

    const matchedInterests = (activity.interests || [])
        .filter(interest =>
            selectedInterests.some(selected =>
                String(selected).trim().toLowerCase() ===
                String(interest).trim().toLowerCase()
            )
        );

    const reasons = [];

    if (matchedInterests.length > 0) {
        reasons.push(
            `Matches your interests in ${matchedInterests.join(', ')}.`
        );
    } else {
        reasons.push(
            'Adds variety to your travel experience.'
        );
    }

    if (
        preferences.travelGroup &&
        preferences.travelGroup.toLowerCase() !== 'none'
    ) {
        reasons.push(
            `Suitable for your ${preferences.travelGroup} travel group.`
        );
    }

    reasons.push(
        `Fits your ${preferences.tripPace || 'Balanced'} trip pace.`
    );

    return reasons.join(' ');
}

// Generate a personalized three-day itinerary
function generateItinerary(
    destination,
    activities,
    preferences = {}
) {
    const {
        interests = [],
        travelGroup = 'None',
        tripPace = 'Balanced',
        budget = 'Any'
    } = preferences;

    const dailyHours = getDailyHours(tripPace);
    const targetActivities = getTargetActivityCount(tripPace);
    const numberOfDays = 3;

    const rankedActivities = rankActivities(
        activities,
        preferences
    );

    // Initialize the daily itinerary
    const days = Array.from(
        { length: numberOfDays },
        (_, index) => ({
            day: index + 1,
            activities: [],
            totalHours: 0,
            totalCost: 0
        })
    );

    const selectedIds = new Set();

    // Select unique activities based on personalization ranking
    const prioritizedActivities = [
        ...new Map(
            rankedActivities.map(activity => [
                activity.id,
                activity
            ])
        ).values()
    ].slice(0, targetActivities);

    // Schedule longer activities first for Packed itineraries
    // to avoid fragmenting available daily capacity.
    const schedulingOrder =
        String(tripPace).trim().toLowerCase() === 'packed'
            ? [...prioritizedActivities].sort(
                (a, b) =>
                    Number(b.durationHours) -
                    Number(a.durationHours)
            )
            : prioritizedActivities;

    // Select and distribute activities across days
    for (const activity of schedulingOrder) {

        const activityId = activity.id;

        // Prevent duplicate activities
        if (selectedIds.has(activityId)) {
            continue;
        }

        const duration = Number(activity.durationHours);
        const cost = Number(activity.cost || 0);

        // Relaxed and Balanced: distribute activities evenly.
        // Packed: consolidate activities to preserve capacity.
        const isPacked =
            String(tripPace).trim().toLowerCase() === 'packed';

        const availableDays = [...days].sort(
            (a, b) => isPacked
                ? b.totalHours - a.totalHours
                : a.totalHours - b.totalHours
        );

        // Find a day with sufficient remaining time
        const selectedDay = availableDays.find(day =>
            day.totalHours + duration <= dailyHours
        );

        if (!selectedDay) {
            continue;
        }

        selectedDay.activities.push({
            id: activityId,
            name: activity.name,
            category: activity.category,
            description: activity.description,
            duration: activity.duration,
            durationHours: duration,
            cost,
            interests: activity.interests,
            suitability: activity.suitability,
            interestMatches: activity.interestMatches,
            explanation: explainActivity(
                activity,
                preferences
            )
        });

        selectedDay.totalHours += duration;
        selectedDay.totalCost += cost;

        selectedIds.add(activityId);
    }

    // Calculate itinerary totals
    const totalActivities = selectedIds.size;

    const totalActivityHours = days.reduce(
        (total, day) => total + day.totalHours,
        0
    );

    const totalActivityCost = days.reduce(
        (total, day) => total + day.totalCost,
        0
    );

    // Generate an overall itinerary explanation
    let explanation =
        `This three-day itinerary for ${destination.name} ` +
        `was generated using your ${tripPace} trip pace, ` +
        `with a maximum of ${dailyHours} activity hours per day.`;

    if (interests.length > 0) {
        explanation +=
            ` Activities are prioritized according to your ` +
            `interests in ${interests.join(', ')}.`;
    }

    if (travelGroup.toLowerCase() !== 'none') {
        explanation +=
            ` Selected activities are suitable for ` +
            `your ${travelGroup} travel group.`;
    }

    if (totalActivities < targetActivities) {
        explanation +=
            ` ${totalActivities} of ${targetActivities} target ` +
            `activities were scheduled based on available ` +
            `activities and scheduling constraints.`;
    }

    return {
        destinationId: destination.id,
        destinationName: destination.name,

        preferences: {
            interests,
            travelGroup,
            tripPace,
            budget
        },

        summary: {
            numberOfDays,
            dailyHoursLimit: dailyHours,
            targetActivities,
            eligibleActivities: rankedActivities.length,
            totalActivities,
            totalActivityHours,
            totalActivityCost,
            targetMet: totalActivities === targetActivities
        },

        days,
        explanation
    };
}

module.exports = {
    getTargetActivityCount,
    rankActivities,
    generateItinerary
};
