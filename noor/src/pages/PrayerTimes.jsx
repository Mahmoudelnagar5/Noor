import { useState, useEffect } from 'react';
import { RefreshCw, Bell, BellOff, MapPin, Compass } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import usePrayerTimes from '../hooks/usePrayerTimes';
import useAppStore from '../store/useAppStore';
import usePrayerStore from '../store/usePrayerStore';
import { getCurrentPrayer, getTimeUntilPrayer, PRAYER_NAMES, getPrayerIcon } from '../utils/prayerCalculations';
import { formatCountdown, formatPrayerTime } from '../utils/formatters';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import AvailableSoon from '../components/ui/AvailableSoon';

const PrayerTimes = () => {
    const navigate = useNavigate();
    const { timings, loading, error, refetch } = usePrayerTimes();
    const { location } = useAppStore();
    const { notifications, toggleNotification, markPrayer, isPrayerMarked } = usePrayerStore();

    const [countdown, setCountdown] = useState(0);
    const [currentPrayer, setCurrentPrayer] = useState('dhuhr');
    const [nextPrayer, setNextPrayer] = useState('asr');

    useEffect(() => {
        if (!timings) return;

        const updatePrayerInfo = () => {
            const { currentPrayer: cp, nextPrayer: np } = getCurrentPrayer(timings);
            setCurrentPrayer(cp);
            setNextPrayer(np);

            const seconds = getTimeUntilPrayer(timings, np);
            setCountdown(seconds);
        };

        updatePrayerInfo();
        const interval = setInterval(updatePrayerInfo, 1000);

        return () => clearInterval(interval);
    }, [timings]);

    const prayers = ['fajr', 'shuruq', 'dhuhr', 'asr', 'maghrib', 'isha'];
    const today = new Date().toISOString().split('T')[0];

    if (loading) {
        return (
            <div className="p-4 max-w-4xl mx-auto">
                <p className="text-center text-noor-muted py-8">جاري تحميل مواقيت الصلاة...</p>
            </div>
        );
    }

    if (error || !timings) {
        return (
            <div className="p-4 max-w-4xl mx-auto text-center">
                <p className="text-red-500 mb-4">تعذر تحميل مواقيت الصلاة</p>
                <p className="text-sm text-noor-muted mb-4">
                    {location.city ? `الموقع: ${location.city}` : 'يرجى تفعيل تحديد الموقع'}
                </p>
                <AvailableSoon className="mb-4" />
                <Button onClick={refetch}>
                    <RefreshCw size={18} className="ms-2" /> إعادة المحاولة
                </Button>
            </div>
        );
    }

    return (
        <div className="p-4 max-w-4xl mx-auto space-y-6" dir="rtl">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-primary font-quran">مواقيت الصلاة</h1>
                    {location.city && (
                        <p className="text-noor-muted flex items-center gap-1 mt-1">
                            <MapPin size={14} /> {location.city}, {location.country}
                        </p>
                    )}
                </div>
                <button onClick={refetch} className="p-2 hover:bg-noor-bg-secondary rounded-full transition-colors">
                    <RefreshCw size={20} className="text-noor-muted" />
                </button>
            </div>

            {/* Current Prayer Hero Card */}
            <Card className="bg-gradient-to-br from-primary to-primary-dark text-white p-6 relative overflow-hidden">
                {/* Decorative pattern */}
                <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>

                <div className="relative z-10">
                    <div className="text-center mb-6">
                        <p className="text-white/80 text-sm mb-2">الصلاة الحالية</p>
                        <div className="text-4xl mb-2">{getPrayerIcon(currentPrayer)}</div>
                        <h2 className="text-3xl font-bold mb-1">{PRAYER_NAMES[currentPrayer]}</h2>
                        <p className="text-xl font-mono">{formatPrayerTime(timings?.[currentPrayer])}</p>
                    </div>

                    {/* Next prayer countdown */}
                    {nextPrayer && countdown > 0 && (
                        <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 text-center mb-6">
                            <p className="text-sm mb-1 text-white/80">الصلاة القادمة</p>
                            <p className="text-2xl font-bold">{PRAYER_NAMES[nextPrayer]} - {formatPrayerTime(timings?.[nextPrayer])}</p>
                            <p className="text-3xl font-mono mt-2 text-accent" dir="ltr">{formatCountdown(countdown)}</p>
                        </div>
                    )}

                    {/* All prayer times grid */}
                    <div className="grid grid-cols-3 gap-3">
                        {prayers.map((prayer) => (
                            <div
                                key={prayer}
                                className={`bg-white/10 backdrop-blur-sm rounded-xl p-3 text-center transition-all ${prayer === currentPrayer ? 'ring-2 ring-accent bg-white/20' : ''
                                    }`}
                            >
                                <span className="text-xl">{getPrayerIcon(prayer)}</span>
                                <p className="text-sm font-medium mt-1">{PRAYER_NAMES[prayer]}</p>
                                <p className="text-lg font-bold font-mono">{formatPrayerTime(timings?.[prayer])}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </Card>

            {/* Quick Actions */}
            <div className="grid grid-cols-2 gap-4">
                <Card
                    onClick={() => navigate('/qibla')}
                    className="cursor-pointer hover:border-primary/50 transition-all p-4 flex items-center gap-3"
                >
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                        <Compass className="text-primary" size={24} />
                    </div>
                    <div>
                        <h3 className="font-bold text-noor-text">اتجاه القبلة</h3>
                        <p className="text-xs text-noor-muted">اعرف اتجاه القبلة</p>
                    </div>
                </Card>

                <Card
                    onClick={() => navigate('/prayer-tracker')}
                    className="cursor-pointer hover:border-primary/50 transition-all p-4 flex items-center gap-3"
                >
                    <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center">
                        <Bell className="text-accent" size={24} />
                    </div>
                    <div>
                        <h3 className="font-bold text-noor-text">تتبع الصلاة</h3>
                        <p className="text-xs text-noor-muted">سجل صلواتك</p>
                    </div>
                </Card>
            </div>

            {/* Prayer Tracking */}
            <Card className="p-4">
                <h3 className="font-bold text-noor-text mb-4">تتبع صلاة اليوم</h3>
                <div className="space-y-3">
                    {prayers.filter(p => p !== 'shuruq').map((prayer) => (
                        <div key={prayer} className="flex items-center justify-between py-2">
                            <div className="flex items-center gap-3">
                                <span className="text-lg">{getPrayerIcon(prayer)}</span>
                                <div>
                                    <span className="font-medium text-noor-text">{PRAYER_NAMES[prayer]}</span>
                                    <span className="text-sm text-noor-muted ms-2">{formatPrayerTime(timings?.[prayer])}</span>
                                </div>
                            </div>
                            <button
                                onClick={() => markPrayer(today, prayer, !isPrayerMarked(today, prayer))}
                                className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all ${isPrayerMarked(today, prayer)
                                    ? 'bg-primary border-primary text-white'
                                    : 'border-noor-border hover:border-primary'
                                    }`}
                            >
                                {isPrayerMarked(today, prayer) && <span className="text-sm">✓</span>}
                            </button>
                        </div>
                    ))}
                </div>
            </Card>

            {/* Notification settings */}
            <Card className="p-4">
                <h3 className="font-bold text-noor-text mb-4">إعدادات التنبيهات</h3>
                <div className="space-y-3">
                    {prayers.map((prayer) => (
                        <div key={prayer} className="flex items-center justify-between py-2">
                            <div className="flex items-center gap-3">
                                <span className="text-lg">{getPrayerIcon(prayer)}</span>
                                <span className="text-noor-text">{PRAYER_NAMES[prayer]}</span>
                            </div>
                            <button
                                onClick={() => toggleNotification(prayer)}
                                className={`p-2 rounded-full transition-colors ${notifications[prayer] ? 'text-primary' : 'text-noor-muted'
                                    }`}
                            >
                                {notifications[prayer] ? <Bell size={20} /> : <BellOff size={20} />}
                            </button>
                        </div>
                    ))}
                </div>
            </Card>
        </div>
    );
};

export default PrayerTimes;