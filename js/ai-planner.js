// AI Itinerary Planner Logic

const KNOWLEDGE_BASE = {
    // 1. Specific Destinations (The "Expert" Knowledge)
    destinations: {
        'goa': { type: 'beach', name: 'Goa', highlights: ['Calangute Beach', 'Fort Aguada', 'Tito\'s Lane', 'Dudhsagar Falls', 'Anjuna Flea Market'] },
        'kerala': { type: 'nature', name: 'Kerala', highlights: ['Alleppey Houseboat', 'Munnar Tea Gardens', 'Thekkady Wildlife', 'Kochi Fort', 'Varkala Cliff'] },
        'manali': { type: 'mountain', name: 'Manali', highlights: ['Solang Valley', 'Rohtang Pass', 'Hadimba Temple', 'Mall Road', 'Old Manali Cafes'] },
        'jaipur': { type: 'heritage', name: 'Jaipur', highlights: ['Amber Fort', 'Hawa Mahal', 'City Palace', 'Jantar Mantar', 'Chokhi Dhani'] },
        'udaipur': { type: 'heritage', name: 'Udaipur', highlights: ['City Palace', 'Lake Pichola Boat Ride', 'Jag Mandir', 'Saheliyon Ki Bari', 'Vintage Car Museum'] },
        'varanasi': { type: 'spiritual', name: 'Varanasi', highlights: ['Kashi Vishwanath Temple', 'Ganga Aarti at Dashashwamedh', 'Sarnath', 'Morning Boat Ride', 'Assi Ghat'] },
        'rishikesh': { type: 'spiritual', name: 'Rishikesh', highlights: ['Laxman Jhula', 'River Rafting', 'Beatles Ashram', 'Triveni Ghat Aarti', 'Neer Garh Waterfall'] },
        'ladakh': { type: 'mountain', name: 'Ladakh', highlights: ['Pangong Lake', 'Nubra Valley', 'Khardung La', 'Thiksey Monastery', 'Magnetic Hill'] },
        'andaman': { type: 'beach', name: 'Andaman', highlights: ['Radhanagar Beach', 'Scuba Diving at Havelock', 'Cellular Jail', 'Ross Island', 'Elephant Beach'] },
        'coorg': { type: 'nature', name: 'Coorg', highlights: ['Abbey Falls', 'Dubare Elephant Camp', 'Raja\'s Seat', 'Coffee Plantations', 'Talakaveri'] },
        'mumbai': { type: 'city', name: 'Mumbai', highlights: ['Gateway of India', 'Marine Drive', 'Elephanta Caves', 'Colaba Causeway', 'Juhu Beach'] },
        'delhi': { type: 'city', name: 'Delhi', highlights: ['India Gate', 'Red Fort', 'Qutub Minar', 'Lotus Temple', 'Chandni Chowk Food Walk'] }
    },

    // 2. Archetypes (The "Backups" used when specific highlights run out or for generic requests)
    archetypes: {
        'beach': ['Relaxing Morning Walk on the Beach', 'Water Sports Adventure (Jet Ski / Parasailing)', 'Seafood Lunch at a Shack', 'Sunset Cruise', 'Beachside Candlelight Dinner'],
        'mountain': ['Sunrise View Point Trek', 'Visit Local Monasteries/Temples', 'Cozy Cafe Lunch with a View', 'Adventure Activity (Paragliding/Zipline)', 'Bonfire & Stargazing Night'],
        'heritage': ['Guided Heritage Walk', 'Museum Visit', 'Traditional Thali Lunch', 'sunset at a Fort/Palace', 'Cultural Dance Performance'],
        'spiritual': ['Morning Yoga / Meditation', 'Temple Darshan', 'Sattvic Lunch', 'Evening Aarti Ceremony', 'Peaceful Walk by the River'],
        'nature': ['Nature Trail / Trek', 'Botanical Garden Visit', 'Picnic by a Waterfall', 'Wildlife Safari', 'Eco-Stay Experience'],
        'city': ['Heritage Monument Tour', 'Shopping at Local Markets', 'Street Food Tasting', 'Visit Modern Art Gallery', 'Rooftop Lounge Dinner']
    }
};

export const AI_Planner = {

    // 1. PARSE: Understand the User's Intent
    parseRequest: (text) => {
        text = text.toLowerCase();

        // Default Logic
        let plan = {
            destination: null,
            days: 3, // Default
            travelers: 'Couple', // Default
            type: 'city' // Default fallback
        };

        // Extract Days (simple heuristics)
        const daysMatch = text.match(/(\d+)\s*day/);
        if (daysMatch) plan.days = Math.min(parseInt(daysMatch[1]), 10); // Cap at 10 days to be safe
        if (text.includes('week')) plan.days = 7;
        if (text.includes('weekend')) plan.days = 2;

        // Extract Destination
        for (const [key, data] of Object.entries(KNOWLEDGE_BASE.destinations)) {
            if (text.includes(key)) {
                plan.destination = data;
                plan.type = data.type;
                break;
            }
        }

        // If no specific destination found, try to guess type from text
        if (!plan.destination) {
            if (text.includes('beach') || text.includes('sea')) plan.type = 'beach';
            else if (text.includes('mountain') || text.includes('hill') || text.includes('snow')) plan.type = 'mountain';
            else if (text.includes('religious') || text.includes('temple') || text.includes('spiritual')) plan.type = 'spiritual';
            else if (text.includes('history') || text.includes('fort') || text.includes('ancient')) plan.type = 'heritage';
            else if (text.includes('nature') || text.includes('forest') || text.includes('wild')) plan.type = 'nature';
        }

        return plan;
    },

    // 2. GENERATE: Build the Itinerary
    generatePlan: (text) => {
        const params = AI_Planner.parseRequest(text);
        const dailyPlan = [];

        // Logic to fill days
        for (let i = 1; i <= params.days; i++) {
            const dayActivities = [];

            // Morning
            if (params.destination && params.destination.highlights[i - 1]) {
                // If we have a specific highlight for this day, use it
                dayActivities.push({ time: 'Morning', activity: 'Visit ' + params.destination.highlights[i - 1] });
            } else {
                // Use Archetype generic
                dayActivities.push({ time: 'Morning', activity: KNOWLEDGE_BASE.archetypes[params.type][0] });
            }

            // Afternoon (Mix specific info with archetypes)
            dayActivities.push({ time: 'Afternoon', activity: KNOWLEDGE_BASE.archetypes[params.type][2] }); // Lunch
            if (params.destination && params.destination.highlights[i]) {
                dayActivities.push({ time: 'Late Afternoon', activity: 'Explore ' + params.destination.highlights[i] });
            } else {
                dayActivities.push({ time: 'Late Afternoon', activity: KNOWLEDGE_BASE.archetypes[params.type][1] });
            }

            // Evening
            dayActivities.push({ time: 'Evening', activity: KNOWLEDGE_BASE.archetypes[params.type][3] });
            dayActivities.push({ time: 'Night', activity: KNOWLEDGE_BASE.archetypes[params.type][4] });

            dailyPlan.push({ day: i, activities: dayActivities });
        }

        return {
            title: params.destination ? `Trip to ${params.destination.name}` : `Your ${params.type} Getaway`,
            subtitle: `${params.days} Days • ${params.travelers}`,
            itinerary: dailyPlan
        };
    }
};
