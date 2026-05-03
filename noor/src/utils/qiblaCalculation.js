// Qibla direction calculation
const KAABA_COORDS = {
    lat: 21.4225,
    lng: 39.8262
};

// Calculate Qibla bearing from user location
export const calculateQiblaBearing = (userLat, userLng) => {
    const lat1 = toRadians(userLat);
    const lng1 = toRadians(userLng);
    const lat2 = toRadians(KAABA_COORDS.lat);
    const lng2 = toRadians(KAABA_COORDS.lng);

    const dLng = lng2 - lng1;

    const y = Math.sin(dLng) * Math.cos(lat2);
    const x = Math.cos(lat1) * Math.sin(lat2) -
        Math.sin(lat1) * Math.cos(lat2) * Math.cos(dLng);

    let bearing = toDegrees(Math.atan2(y, x));
    bearing = (bearing + 360) % 360;

    return bearing;
};

// Calculate distance to Kaaba in km
export const calculateDistanceToKaaba = (userLat, userLng) => {
    const R = 6371; // Earth's radius in km
    const lat1 = toRadians(userLat);
    const lat2 = toRadians(KAABA_COORDS.lat);
    const dLat = lat2 - lat1;
    const dLng = toRadians(KAABA_COORDS.lng - userLng);

    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(lat1) * Math.cos(lat2) *
        Math.sin(dLng / 2) * Math.sin(dLng / 2);

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return Math.round(R * c);
};

// Get cardinal direction from bearing
export const getCardinalDirection = (bearing) => {
    const directions = ['شمال', 'شمال شرقي', 'شرق', 'جنوب شرقي', 'جنوب', 'جنوب غربي', 'غرب', 'شمال غربي'];
    const index = Math.round(bearing / 45) % 8;
    return directions[index];
};

const toRadians = (degrees) => degrees * (Math.PI / 180);
const toDegrees = (radians) => radians * (180 / Math.PI);