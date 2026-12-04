
/**
 * VOYA Personalization Service
 * Rule-based recommendation logic for destination
 * discovery and personalized itinerary generation.
 */

// Normalize preference values for consistent matching
function normalize(value) {
    return String(value ?? '').trim().toLowerCase();
}

// Count matching user interests
function countInterestMatches(itemInterests = [], userInterests = []) {
    const selected = new Set(userInterests.map(normalize));

    return [...new Set(itemInterests.map(normalize))]
        .filter(interest => selected.has(interest))
        .length;
}

// Check whether an activity suits the selected travel group
function matchesTravelGroup(activity, travelGroup) {
    if (!travelGroup || normalize(travelGroup) === 'none') {
        return true;
    }

    return (activity.suitability || [])
        .map(normalize)
        .includes(normalize(travelGroup));
}

// Define daily activity duration limits by trip pace
function getDailyHours(tripPace) {
    const paceLimits = {
        relaxed: 4,
        balanced: 6,
        packed: 8
    };

    return paceLimits[normalize(tripPace)] || 6;
}

// Calculate the estimated base destination cost
function calculateDestinationCost(destination) {
    const costs = destination.estimatedCosts || {};

    return Object.values(costs).reduce(
        (total, cost) => total + (Number(cost) || 0),
        0
    );
}

// Evaluate activity compatibility for a destination
function evaluateDestinationActivities(
    activities = [],
    preferences = {}
) {
    const {
        travelGroup = 'None',
        tripPace = 'Balanced'
    } = preferences;

    const dailyHours = getDailyHours(tripPace);

    const groupCompatibleActivities = activities.filter(
        activity => matchesTravelGroup(activity, travelGroup)
    );

    const paceCompatibleActivities =
        groupCompatibleActivities.filter(activity => {
            const duration = Number(activity.durationHours);

            return Number.isFinite(duration) &&
                duration > 0 &&
                duration <= dailyHours;
        });

    return {
        totalActivities: activities.length,
        groupCompatibleCount: groupCompatibleActivities.length,
        paceCompatibleCount: paceCompatibleActivities.length,
        dailyHours
    };
}

// Generate a transparent recommendation explanation
function generateDestinationExplanation(
    destination,
    preferences,
    metrics
) {
    const reasons = [];

    const selectedInterests = new Set(
        (preferences.interests || []).map(normalize)
    );

    const matchedInterests = (destination.interests || [])
        .filter(interest =>
            selectedInterests.has(normalize(interest))
        );

    if (matchedInterests.length > 0) {
        reasons.push(
            `Matches your interests in ${matchedInterests.join(', ')}.`
        );
    }

    if (
        preferences.travelGroup &&
        normalize(preferences.travelGroup) !== 'none'
    ) {
        reasons.push(
            `${metrics.groupCompatibleCount} activities are suitable for your travel group.`
        );
    }

    reasons.push(
        `${metrics.paceCompatibleCount} group-compatible activities fit your ${preferences.tripPace || 'Balanced'} pace individually.`
    );

    if (metrics.budgetMatch === true) {
        reasons.push(
            `Matches your preferred ${destination.budget} budget category.`
        );
    } else if (metrics.budgetMatch === false) {
        reasons.push(
            `Falls outside your preferred budget category.`
        );
    }

    return reasons.join(' ');
}

// Rank destinations according to user preferences
function rankDestinations(
    destinations,
    preferences = {},
    activities = []
) {
    const {
        interests = [],
        travelGroup = 'None',
        tripPace = 'Balanced',
        budget
    } = preferences;

    // Group activities by destination ID
    const activitiesByDestination = new Map();

    for (const activity of activities) {
        if (!activitiesByDestination.has(activity.destinationId)) {
            activitiesByDestination.set(
                activity.destinationId,
                []
            );
        }

        activitiesByDestination
            .get(activity.destinationId)
            .push(activity);
    }

    const hasBudgetPreference =
        Boolean(budget) &&
        !['none', 'any'].includes(normalize(budget));

    return destinations.map(destination => {
        const interestMatches = countInterestMatches(
            destination.interests,
            interests
        );

        const destinationActivities =
            activitiesByDestination.get(destination.id) || [];

        const activityMetrics =
            evaluateDestinationActivities(
                destinationActivities,
                preferences
            );

        const estimatedBaseCost =
            calculateDestinationCost(destination);

        const budgetMatch = hasBudgetPreference
            ? normalize(destination.budget) === normalize(budget)
            : null;

        const personalization = {
            interestMatches,
            travelGroup,
            tripPace,
            estimatedBaseCost,
            budgetMatch,
            ...activityMetrics
        };

        return {
            ...destination,
            personalization: {
                ...personalization,
                explanation: generateDestinationExplanation(
                    destination,
                    preferences,
                    personalization
                )
            }
        };
    }).sort((a, b) => {
        const first = a.personalization;
        const second = b.personalization;

        // Priority 1: Interest alignment
        const interestDifference =
            second.interestMatches - first.interestMatches;

        if (interestDifference !== 0) {
            return interestDifference;
        }

        // Priority 2: Travel group compatibility
        const groupDifference =
            second.groupCompatibleCount -
            first.groupCompatibleCount;

        if (groupDifference !== 0) {
            return groupDifference;
        }

        // Priority 3: Trip pace compatibility
        const paceDifference =
            second.paceCompatibleCount -
            first.paceCompatibleCount;

        if (paceDifference !== 0) {
            return paceDifference;
        }

        // Priority 4: Budget category alignment
        const budgetDifference =
            Number(second.budgetMatch) -
            Number(first.budgetMatch);

        if (budgetDifference !== 0) {
            return budgetDifference;
        }

        // Final tie-breaker: Lower estimated base cost
        return first.estimatedBaseCost -
            second.estimatedBaseCost;
    });
}

module.exports = {
    countInterestMatches,
    matchesTravelGroup,
    getDailyHours,
    calculateDestinationCost,
    evaluateDestinationActivities,
    generateDestinationExplanation,
    rankDestinations
};
