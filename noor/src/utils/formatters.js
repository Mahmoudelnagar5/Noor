// Format prayer time from 24h format to 12h Arabic format
export const formatPrayerTime = (timeStr) => {
    if (!timeStr) return '--:--';
    const [hours, minutes] = timeStr.split(':').map(Number);
    const period = hours >= 12 ? 'م' : 'ص';
    const displayHours = hours === 0 ? 12 : hours > 12 ? hours - 12 : hours;
    return `${displayHours}:${minutes.toString().padStart(2, '0')} ${period}`;
};

// Format countdown time
export const formatCountdown = (seconds) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    if (hrs > 0) {
        return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};

// Get greeting based on time of day
export const getTimeGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'صباح الخير';
    if (hour < 17) return 'مساء الخير';
    return 'مساء الخير';
};

// Format date to Arabic
export const formatArabicDate = (date) => {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return new Intl.DateTimeFormat('ar-EG', options).format(date);
};

// Convert Gregorian to Hijri (approximate)
export const gregorianToHijri = (date) => {
    const d = new Date(date);
    const gregorianYear = d.getFullYear();
    const gregorianMonth = d.getMonth() + 1;
    const gregorianDay = d.getDate();

    // Approximate conversion
    const hijriYear = Math.floor((gregorianYear - 622) * (33 / 32));
    const hijriMonths = ['محرم', 'صفر', 'ربيع الأول', 'ربيع الثاني', 'جمادى الأولى', 'جمادى الآخرة', 'رجب', 'شعبان', 'رمضان', 'شوال', 'ذو القعدة', 'ذو الحجة'];
    const hijriMonth = hijriMonths[gregorianMonth % 12];

    return {
        day: gregorianDay,
        month: hijriMonth,
        year: hijriYear,
        formatted: `${gregorianDay} ${hijriMonth} ${hijriYear} هـ`
    };
};

// Truncate text
export const truncateText = (text, maxLength) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
};

// Share functionality
export const shareContent = async (title, text, url) => {
    if (navigator.share) {
        try {
            await navigator.share({ title, text, url });
        } catch (err) {
            console.log('Share cancelled');
        }
    } else {
        // Fallback: copy to clipboard
        navigator.clipboard.writeText(text + ' ' + url);
    }
};