// Prayer time calculations and utilities

// Prayer names in Arabic
export const PRAYER_NAMES = {
    fajr: 'الفجر',
    shuruq: 'الشروق',
    dhuhr: 'الظهر',
    asr: 'العصر',
    maghrib: 'المغرب',
    isha: 'العشاء'
};

// Get current prayer based on time
export const getCurrentPrayer = (timings, currentTime = new Date()) => {
    const prayers = ['fajr', 'shuruq', 'dhuhr', 'asr', 'maghrib', 'isha'];
    const currentMinutes = currentTime.getHours() * 60 + currentTime.getMinutes();

    let currentPrayer = 'isha';
    let nextPrayer = 'fajr';

    for (let i = 0; i < prayers.length; i++) {
        const prayerTime = timings[prayers[i]];
        if (!prayerTime) continue;

        const [hours, minutes] = prayerTime.split(':').map(Number);
        const prayerMinutes = hours * 60 + minutes;

        if (currentMinutes >= prayerMinutes) {
            currentPrayer = prayers[i];
            nextPrayer = prayers[(i + 1) % prayers.length];
        } else {
            break;
        }
    }

    return { currentPrayer, nextPrayer };
};

// Calculate time until next prayer in seconds
export const getTimeUntilPrayer = (timings, nextPrayer, currentTime = new Date()) => {
    const prayerTime = timings[nextPrayer];
    if (!prayerTime) return 0;

    const [hours, minutes] = prayerTime.split(':').map(Number);
    const prayerDate = new Date(currentTime);
    prayerDate.setHours(hours, minutes, 0, 0);

    // If prayer time is earlier today, it's tomorrow
    if (prayerDate <= currentTime) {
        prayerDate.setDate(prayerDate.getDate() + 1);
    }

    const diff = prayerDate - currentTime;
    return Math.max(0, Math.floor(diff / 1000));
};

// Get gradient class based on current prayer
export const getPrayerGradient = (prayerName) => {
    const gradients = {
        fajr: 'from-indigo-900 via-blue-800 to-purple-900',
        shuruq: 'from-orange-400 via-yellow-300 to-blue-400',
        dhuhr: 'from-sky-400 via-blue-300 to-cyan-200',
        asr: 'from-orange-500 via-amber-400 to-yellow-300',
        maghrib: 'from-red-600 via-orange-500 to-purple-700',
        isha: 'from-slate-900 via-indigo-900 to-purple-900'
    };
    return gradients[prayerName] || gradients.dhuhr;
};

// Get weather icon based on prayer time
export const getPrayerIcon = (prayerName) => {
    const icons = {
        fajr: '🌅',
        shuruq: '☀️',
        dhuhr: '🌤️',
        asr: '⛅',
        maghrib: '🌇',
        isha: '🌙'
    };
    return icons[prayerName] || '🕌';
};