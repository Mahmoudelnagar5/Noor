import { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Sun, Moon, Calendar } from 'lucide-react';
import usePrayerTimes from '../hooks/usePrayerTimes';
import { getHijriDate } from '../utils/hijriDate';
import { getCurrentPrayer, getTimeUntilPrayer, PRAYER_NAMES, getPrayerIcon } from '../utils/prayerCalculations';
import { formatPrayerTime, formatCountdown } from '../utils/formatters';
import Card from '../components/ui/Card';
import usePrayerStore from '../store/usePrayerStore';
import useQuranStore from '../store/useQuranStore';
import useAzkarStore from '../store/useAzkarStore';
import surahsData from '../data/quran/surahs_name.json';
import AZKAR_CATEGORIES from '../data/azkarData';
import dailyQuotes from '../data/quota/daily_quotes.json';
import sunanData from '../data/sunan/sunan.json';
import namesOfAllah from '../data/asma_allah_alhusna/names_of_allah.json';

// Helper for gregorian date
const getGregorianDate = () => {
    return new Intl.DateTimeFormat('ar-EG', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    }).format(new Date());
};

const WeeklyTracker = () => {
    const days = ['السبت', 'الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'];
    const prayers = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];
    const prayerIcons = ['🌄', '☀️', '⛅', '🌅', '🌙'];
    const { getWeekStats } = usePrayerStore();
    const weekStats = getWeekStats();

    // Get tracking data for the week
    const getDateKey = (date) => date.toISOString().split('T')[0];
    const today = new Date();
    const { tracking } = usePrayerStore.getState ? usePrayerStore() : { tracking: {} };

    // Calculate daily progress for the week grid
    const getDayProgress = (dayOffset) => {
        const date = new Date(today);
        date.setDate(date.getDate() - (6 - dayOffset));
        const dateKey = getDateKey(date);
        // This would need access to the store state - using mock for now
        return prayers.map(() => Math.random() > 0.3 ? 'full' : Math.random() > 0.5 ? 'half' : 'empty');
    };

    return (
        <Card className="p-6 flex flex-col h-full border border-noor-border shadow-sm bg-noor-card">
            <h3 className="font-bold text-lg mb-6 text-center text-noor-text">تتبع الصلاة الأسبوعي</h3>

            <div className="flex-1">
                <div className="flex justify-between items-center mb-4 px-2">
                    <span className="w-16 text-transparent">يوم</span>
                    <div className="flex gap-4 text-noor-muted text-lg">
                        {prayerIcons.map((icon, idx) => (
                            <span key={idx}>{icon}</span>
                        ))}
                    </div>
                </div>

                <div className="space-y-3">
                    {days.map((day, idx) => {
                        const dayProgress = getDayProgress(idx);
                        return (
                            <div key={day} className="flex justify-between items-center px-2">
                                <span className="w-16 text-sm text-noor-text font-medium">{day}</span>
                                <div className="flex gap-3">
                                    {dayProgress.map((status, prayerIdx) => (
                                        <div key={prayerIdx} className="w-5 h-5 rounded-full border-2 border-primary flex items-center justify-center overflow-hidden bg-white">
                                            {status === 'full' && <div className="w-full h-full bg-primary rounded-full" />}
                                            {status === 'half' && (
                                                <div className="absolute w-1/2 h-full bg-accent rounded-l-full" style={{ clipPath: 'inset(0 50% 0 0)' }} />
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            <div className="mt-8 pt-6 border-t border-noor-border text-center">
                <div className="text-4xl font-bold text-primary mb-2">{Math.round(weekStats.percentage)}٪</div>
                <div className="text-sm text-noor-muted">معدل الالتزام</div>
            </div>
        </Card>
    );
};


const Home = () => {
    const { timings, loading: prayerLoading, error: prayerError, refetch: refetchPrayerTimes } = usePrayerTimes();
    const hijri = getHijriDate();
    const gregorian = getGregorianDate();
    const readingProgress = useQuranStore((state) => state.readingProgress);
    const getCategoryProgress = useAzkarStore((state) => state.getCategoryProgress);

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

    const displayPrayers = ['fajr', 'shuruq', 'dhuhr', 'asr', 'maghrib', 'isha'];
    const dateKey = useMemo(() => new Date().toISOString().slice(0, 10), []);
    const dailyQuote = useMemo(() => {
        if (!Array.isArray(dailyQuotes) || dailyQuotes.length === 0) return null;
        let hash = 0;
        for (let i = 0; i < dateKey.length; i += 1) {
            hash = (hash * 31 + dateKey.charCodeAt(i)) % dailyQuotes.length;
        }
        return dailyQuotes[hash];
    }, [dateKey]);

    const getQuoteIcon = (type) => (type === 'quran' ? '📖' : '☪️');
    const getQuoteTypeName = (type) => (type === 'quran' ? 'آية قرآنية' : 'حديث شريف');

    const sunanSummary = useMemo(() => {
        const categories = new Set();
        sunanData.forEach((item) => {
            if (item?.category) categories.add(item.category);
        });
        return {
            total: sunanData.length,
            categories: categories.size,
            sample: sunanData[0]?.title || 'سنن اليوم'
        };
    }, []);

    const asmaSummary = useMemo(() => ({
        total: namesOfAllah.length,
        sample: namesOfAllah[0]?.name || 'أسماء الله الحسنى'
    }), []);

    const continueReading = useMemo(() => {
        const surahsList = surahsData?.data?.surahs || [];
        const entries = Object.entries(readingProgress || {});
        if (entries.length === 0 || surahsList.length === 0) {
            return null;
        }

        const [surahId, ayah] = entries.reduce((best, current) => {
            const bestAyah = Number(best[1] || 0);
            const currentAyah = Number(current[1] || 0);
            return currentAyah > bestAyah ? current : best;
        }, entries[0]);

        const surahNumber = Number(surahId);
        const surahInfo = surahsList.find((item) => Number(item.number) === surahNumber);
        if (!surahInfo) return null;

        const totalAyahs = Number(surahInfo.ayahsNumber) || 0;
        const currentAyah = Math.min(Number(ayah) || 0, totalAyahs || 0);
        const percentage = totalAyahs ? Math.round((currentAyah / totalAyahs) * 100) : 0;

        return {
            surahNumber,
            surahName: surahInfo.name,
            currentAyah,
            totalAyahs,
            percentage
        };
    }, [readingProgress]);

    const azkarSummary = useMemo(() => {
        if (!Array.isArray(AZKAR_CATEGORIES) || AZKAR_CATEGORIES.length === 0) {
            return null;
        }

        const summaries = AZKAR_CATEGORIES.map((category) => {
            const progress = getCategoryProgress(category.id, category.total);
            return {
                ...category,
                completed: progress.completed || 0,
                total: progress.total || category.total,
                percentage: Math.round(progress.percentage || 0)
            };
        });

        return summaries.reduce((best, current) => (
            current.percentage > best.percentage ? current : best
        ), summaries[0]);
    }, [getCategoryProgress]);

    return (
        <div className="flex flex-col xl:flex-row gap-6 max-w-7xl mx-auto h-full pb-20 xl:pb-0">
            {/* Main Content Area */}
            <div className="flex-1 space-y-6">

                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <h1 className="text-2xl font-bold text-noor-text flex items-center gap-2">
                            السلام عليكم يا محمود
                            <Moon className="text-accent fill-accent" size={24} />
                        </h1>
                        <div className="flex gap-4 mt-2 text-sm text-noor-muted">
                            <span className="flex items-center gap-1">
                                <Calendar size={14} /> {hijri.formatted}
                            </span>
                            <span className="flex items-center gap-1">
                                <Calendar size={14} /> {gregorian}
                            </span>
                        </div>
                    </div>
                    {/* <div className="flex items-center gap-4"> */}
                    {/* {[
                            {
                                id: 'notifications', indicatorColor: 'red', element: (
                                    <button className="relative p-2 text-noor-muted hover:text-noor-text transition-colors">
                                        <Bell size={24} />
                                    </button>
                                )
                            },
                            // {
                            //     id: 'profile', indicatorColor: 'green', element: (
                            //         <div className="w-12 h-12 rounded-full bg-primary overflow-hidden border-2 border-white shadow-sm">
                            //             <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Mahmoud&backgroundColor=34d399" alt="User" className="w-full h-full object-cover" />
                            //         </div>
                            //     )
                            // },
                        ].filter(item => item.indicatorColor !== 'red').map(item => (
                            <div key={item.id}>{item.element}</div>
                        ))} */}
                    {/* </div> */}
                </div>


                {/* <div className="space-y-3">
                    <div className="flex items-center justify-between">
                        <h2 className="text-lg font-bold text-noor-text">لوحة اليوم</h2>
                        <Sparkles className="text-accent" size={18} />
                    </div>
                    {galleryItems.length === 0 ? (
                        <AvailableSoon />
                    ) : (
                        <div className="flex gap-4 overflow-x-auto pb-2">
                            {galleryItems.map((item) => (
                                <Card
                                    key={item.id}
                                    className={`min-w-[220px] bg-gradient-to-br ${item.gradient} border border-noor-border/70`}
                                    hover={false}
                                >
                                    <div className="space-y-2">
                                        <h3 className="text-base font-bold text-noor-text">{item.title}</h3>
                                        <p className="text-xs text-noor-muted">{item.subtitle}</p>
                                    </div>
                                </Card>
                            ))}
                        </div>
                    )}
                </div> */}

                {/* Prayer Times Hero */}
                <div className="bg-gradient-to-br from-primary to-primary-dark rounded-2xl p-6 text-white shadow-lg relative overflow-hidden">
                    {/* Decorative pattern */}
                    <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>

                    <h2 className="text-center font-bold mb-8 relative z-10 text-lg">مواقيت الصلاة اليوم</h2>

                    {(!timings && (prayerLoading || prayerError)) && (
                        <div className="relative z-10 mb-6 text-center">
                            {prayerLoading && (
                                <p className="text-sm text-white/80">جارٍ تحميل المواقيت...</p>
                            )}
                            {!prayerLoading && prayerError === 'location_unavailable' && (
                                <div className="space-y-2">
                                    <p className="text-sm text-white/80">فعّل إذن الموقع لعرض مواقيت دقيقة.</p>
                                    <button
                                        type="button"
                                        onClick={refetchPrayerTimes}
                                        className="text-xs px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
                                    >
                                        إعادة المحاولة
                                    </button>
                                </div>
                            )}
                            {!prayerLoading && prayerError && prayerError !== 'location_unavailable' && (
                                <div className="space-y-2">
                                    <p className="text-sm text-white/80">تعذر تحميل المواقيت الآن.</p>
                                    <button
                                        type="button"
                                        onClick={refetchPrayerTimes}
                                        className="text-xs px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
                                    >
                                        إعادة المحاولة
                                    </button>
                                </div>
                            )}
                        </div>
                    )}

                    <div className="flex justify-between items-center relative z-10">
                        {displayPrayers.map((prayer) => {
                            const isNext = prayer === nextPrayer;
                            return (
                                <div key={prayer} className="flex flex-col items-center gap-2">
                                    <div className="text-2xl opacity-80">{getPrayerIcon(prayer)}</div>
                                    <span className="font-bold text-sm">{PRAYER_NAMES[prayer]}</span>
                                    <span className="text-lg font-mono tracking-wider">{timings ? formatPrayerTime(timings[prayer]) : '--:--'}</span>
                                    {isNext && (
                                        <div className="mt-2 bg-accent text-white text-xs py-1 px-3 rounded-full font-bold whitespace-nowrap">
                                            القادمة
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>

                    <div className="mt-6 flex justify-between items-end gap-2 relative z-10">
                        <span className="text-accent font-bold text-sm">
                            متبقي للصلاة القادمة {PRAYER_NAMES[nextPrayer]}
                        </span>
                        <span className="text-3xl font-mono text-accent font-bold" dir="ltr">{formatCountdown(countdown)}</span>
                    </div>
                </div>

                {/* Quick Stats Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Continue Reading */}
                    <Card className="p-4 border border-noor-border shadow-sm flex flex-col items-center justify-center text-center hover:border-primary/30 transition-colors cursor-pointer bg-noor-card">
                        <BookOpen className="text-primary mb-3" size={28} />
                        <h3 className="font-bold text-noor-text mb-1 text-sm">أكمل القراءة</h3>
                        <p className="text-xs text-noor-muted mb-3">
                            {continueReading
                                ? `${continueReading.surahName} - الآية ${continueReading.currentAyah.toLocaleString('ar-EG')}`
                                : 'ابدأ قراءة جديدة'}
                        </p>
                        <div className="w-full h-1.5 bg-noor-bg-secondary rounded-full overflow-hidden">
                            <div
                                className="h-full bg-primary rounded-full"
                                style={{ width: `${continueReading?.percentage || 0}%` }}
                            ></div>
                        </div>
                    </Card>

                    {/* Daily Azkar */}
                    <Card className="p-4 border border-noor-border shadow-sm flex flex-col items-center justify-center text-center hover:border-primary/30 transition-colors cursor-pointer bg-noor-card">
                        <Sun className="text-accent mb-3" size={28} />
                        <h3 className="font-bold text-noor-text mb-1 text-sm">أذكار اليوم</h3>
                        <p className="text-xs text-noor-muted mb-3">
                            {azkarSummary
                                ? `${azkarSummary.completed.toLocaleString('ar-EG')} / ${azkarSummary.total.toLocaleString('ar-EG')} ذكر`
                                : 'لا توجد بيانات اليوم'}
                        </p>
                        <div className="w-10 h-10 rounded-full border-4 border-noor-bg-secondary flex items-center justify-center relative">
                            <svg className="absolute inset-0 w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                                <path strokeDasharray="100, 100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#D4AF37" strokeWidth="4" strokeDashoffset="78" />
                            </svg>
                            <span className="text-xs font-bold text-noor-text z-10">
                                {(azkarSummary?.percentage || 0).toLocaleString('ar-EG')}٪
                            </span>
                        </div>
                        <p className="text-[11px] text-noor-muted mt-3">
                            {azkarSummary?.name || '—'}
                        </p>
                    </Card>
                </div>

                {/* Daily Quote */}
                <Card className="p-6 border border-noor-border shadow-sm bg-noor-card">
                    <div className="flex flex-col gap-4">
                        <div className="flex items-center justify-between">
                            <h3 className="text-lg font-bold text-noor-text">اقتباس اليوم</h3>
                            <div className="flex items-center gap-2 text-sm text-noor-muted">
                                <span className="text-xl">{getQuoteIcon(dailyQuote?.type)}</span>
                                <span>{getQuoteTypeName(dailyQuote?.type)}</span>
                            </div>
                        </div>
                        <p className="quran-text text-2xl leading-loose text-noor-text">
                            {dailyQuote?.text || 'لا يوجد اقتباس اليوم.'}
                        </p>
                        <p className="text-xs text-noor-muted">{dailyQuote?.source || '—'}</p>
                    </div>
                </Card>

                {/* Insight Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                    <Link to="/sunan" className="block">
                        <Card className="p-4 border border-noor-border shadow-sm flex flex-col gap-3 hover:border-primary/30 transition-colors cursor-pointer bg-noor-card">
                            <div className="flex items-center justify-between">
                                <Sun className="text-accent" size={22} />
                                <span className="text-xs text-noor-muted">التفاصيل</span>
                            </div>
                            <div>
                                <h3 className="font-bold text-noor-text text-sm mb-2">سنن اليوم</h3>
                                <p className="text-xs text-noor-muted">{sunanSummary.sample}</p>
                            </div>
                            <div className="flex items-center justify-between text-[11px] text-noor-muted">
                                <span>{sunanSummary.total} سنة</span>
                                <span>{sunanSummary.categories} تصنيف</span>
                            </div>
                        </Card>
                    </Link>

                    <Link to="/asma-al-husna" className="block">
                        <Card className="p-4 border border-noor-border shadow-sm flex flex-col gap-3 hover:border-primary/30 transition-colors cursor-pointer bg-noor-card">
                            <div className="flex items-center justify-between">
                                <Moon className="text-primary" size={22} />
                                <span className="text-xs text-noor-muted">التفاصيل</span>
                            </div>
                            <div>
                                <h3 className="font-bold text-noor-text text-sm mb-2">أسماء الله الحسنى</h3>
                                <p className="text-xs text-noor-muted">{asmaSummary.sample}</p>
                            </div>
                            <div className="text-[11px] text-noor-muted">{asmaSummary.total} اسمًا</div>
                        </Card>
                    </Link>
                </div>
            </div>

        </div>
    );
};

export default Home;