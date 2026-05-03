import { useState } from 'react';
import { ChevronRight, ChevronLeft, CheckCircle, Circle } from 'lucide-react';
import usePrayerStore from '../store/usePrayerStore';
import { PRAYER_NAMES } from '../utils/prayerCalculations';
import { getHijriDate } from '../utils/hijriDate';
import Card from '../components/ui/Card';

const PrayerTracker = () => {
    const [currentDate, setCurrentDate] = useState(new Date());
    const { markPrayer, isPrayerMarked, getStreak, getWeekStats, getMonthData } = usePrayerStore();

    const dateKey = currentDate.toISOString().split('T')[0];
    const hijri = getHijriDate(currentDate);
    const streak = getStreak();
    const weekStats = getWeekStats();
    const monthData = getMonthData();

    const prayers = ['fajr', 'shuruq', 'dhuhr', 'asr', 'maghrib', 'isha'];

    const handlePrevDay = () => {
        const prev = new Date(currentDate);
        prev.setDate(prev.getDate() - 1);
        setCurrentDate(prev);
    };

    const handleNextDay = () => {
        const next = new Date(currentDate);
        next.setDate(next.getDate() + 1);
        setCurrentDate(next);
    };

    const handleTogglePrayer = (prayer) => {
        const currentlyMarked = isPrayerMarked(dateKey, prayer);
        markPrayer(dateKey, prayer, !currentlyMarked);
    };

    const todayCompleted = prayers.filter(p => isPrayerMarked(dateKey, p)).length;
    const todayPercentage = (todayCompleted / prayers.length) * 100;

    return (
        <div className="p-4 max-w-4xl mx-auto space-y-6">
            <h1 className="text-2xl font-bold text-primary">تتبع الصلاة</h1>

            {/* Stats cards */}
            <div className="grid grid-cols-2 gap-4">
                <Card className="text-center">
                    <p className="text-3xl font-bold text-primary">{streak}</p>
                    <p className="text-sm text-noor-muted">أيام متتالية</p>
                </Card>
                <Card className="text-center">
                    <p className="text-3xl font-bold text-accent">{Math.round(weekStats.percentage)}%</p>
                    <p className="text-sm text-noor-muted">هذا الأسبوع</p>
                </Card>
            </div>

            {/* Date navigation */}
            <Card>
                <div className="flex items-center justify-between mb-4">
                    <button onClick={handlePrevDay} className="p-2 hover:bg-noor-bg-secondary rounded-full transition-colors">
                        <ChevronRight size={20} />
                    </button>
                    <div className="text-center">
                        <p className="font-bold">{currentDate.toLocaleDateString('ar-EG', { weekday: 'long', day: 'numeric', month: 'long' })}</p>
                        <p className="text-sm text-noor-muted">{hijri.formatted}</p>
                    </div>
                    <button onClick={handleNextDay} className="p-2 hover:bg-noor-bg-secondary rounded-full transition-colors">
                        <ChevronLeft size={20} />
                    </button>
                </div>

                {/* Progress */}
                <div className="mb-4">
                    <div className="flex justify-between text-sm mb-1">
                        <span>التقدم اليومي</span>
                        <span>{todayCompleted}/{prayers.length}</span>
                    </div>
                    <div className="h-2 bg-noor-border rounded-full overflow-hidden">
                        <div
                            className="h-full bg-gradient-to-r from-primary to-accent rounded-full transition-all"
                            style={{ width: `${todayPercentage}%` }}
                        ></div>
                    </div>
                </div>

                {/* Prayer list */}
                <div className="space-y-2">
                    {prayers.map((prayer) => {
                        const marked = isPrayerMarked(dateKey, prayer);
                        return (
                            <button
                                key={prayer}
                                onClick={() => handleTogglePrayer(prayer)}
                                className={`w-full flex items-center gap-3 p-3 rounded-btn transition-colors ${marked ? 'bg-primary/10' : 'hover:bg-noor-bg-secondary'
                                    }`}
                            >
                                {marked ? (
                                    <CheckCircle size={24} className="text-success" />
                                ) : (
                                    <Circle size={24} className="text-noor-border" />
                                )}
                                <span className={`font-medium ${marked ? 'text-success' : ''}`}>
                                    {PRAYER_NAMES[prayer]}
                                </span>
                            </button>
                        );
                    })}
                </div>
            </Card>

            {/* Monthly heatmap */}
            <Card>
                <h3 className="font-bold mb-4">نظرة شهرية</h3>
                <div className="grid grid-cols-7 gap-1">
                    {['أحد', 'إثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت'].map(day => (
                        <div key={day} className="text-center text-xs text-noor-muted py-1">{day}</div>
                    ))}
                    {monthData.map((day) => (
                        <div
                            key={day.day}
                            className={`aspect-square rounded flex items-center justify-center text-xs font-medium ${day.percentage >= 100 ? 'bg-success text-white' :
                                    day.percentage >= 50 ? 'bg-success/50 text-white' :
                                        day.percentage > 0 ? 'bg-success/20 text-success' :
                                            'bg-noor-border text-noor-muted'
                                }`}
                            title={`${day.prayed}/${day.total}`}
                        >
                            {day.day}
                        </div>
                    ))}
                </div>
            </Card>
        </div>
    );
};

export default PrayerTracker;