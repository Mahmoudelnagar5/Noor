import { getPrayerGradient, PRAYER_NAMES, getPrayerIcon } from '../../utils/prayerCalculations';
import { formatPrayerTime } from '../../utils/formatters';

const PrayerTimesCard = ({ timings, currentPrayer, nextPrayer, countdown }) => {
    const prayers = ['fajr', 'shuruq', 'dhuhr', 'asr', 'maghrib', 'isha'];
    const gradient = getPrayerGradient(currentPrayer);

    return (
        <div className={`bg-gradient-to-br ${gradient} rounded-card p-6 text-white shadow-xl`}>
            {/* Current prayer */}
            <div className="text-center mb-6">
                <p className="text-white/80 text-sm mb-2">الصلاة الحالية</p>
                <h2 className="text-3xl font-bold mb-1">{PRAYER_NAMES[currentPrayer]}</h2>
                <p className="text-xl">{formatPrayerTime(timings?.[currentPrayer])}</p>
            </div>

            {/* Next prayer countdown */}
            {nextPrayer && countdown > 0 && (
                <div className="bg-white/20 backdrop-blur-sm rounded-btn p-4 text-center mb-6">
                    <p className="text-sm mb-1">موعد الصلاة القادمة</p>
                    <p className="text-2xl font-bold">{PRAYER_NAMES[nextPrayer]}</p>
                    <p className="text-3xl font-mono mt-2">{countdown}</p>
                </div>
            )}

            {/* All prayer times */}
            <div className="grid grid-cols-3 gap-3">
                {prayers.map((prayer) => (
                    <div
                        key={prayer}
                        className={`bg-white/10 backdrop-blur-sm rounded-btn p-3 text-center ${prayer === currentPrayer ? 'ring-2 ring-white' : ''
                            }`}
                    >
                        <span className="text-xl">{getPrayerIcon(prayer)}</span>
                        <p className="text-sm font-medium mt-1">{PRAYER_NAMES[prayer]}</p>
                        <p className="text-lg font-bold">{formatPrayerTime(timings?.[prayer])}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default PrayerTimesCard;