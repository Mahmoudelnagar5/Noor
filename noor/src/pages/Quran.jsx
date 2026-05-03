import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Bookmark } from 'lucide-react';
import { loadSurahsList } from '../utils/dataLoader';
import useQuranStore from '../store/useQuranStore';
import Skeleton from '../components/ui/Skeleton';
import Card from '../components/ui/Card';

const Quran = () => {
    const navigate = useNavigate();
    const [surahs, setSurahs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const { getProgress, isBookmarked, addBookmark, removeBookmark } = useQuranStore();

    useEffect(() => {
        const loadData = async () => {
            setLoading(true);
            try {
                const surahsData = await loadSurahsList();
                setSurahs(surahsData);
            } catch (error) {
                console.error('Error loading surahs:', error);
            }
            setLoading(false);
        };
        loadData();
    }, []);

    const filteredSurahs = surahs.filter(s =>
        s.name?.includes(searchQuery) ||
        s.englishName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.number?.toString() === searchQuery
    );

    const handleSurahClick = (surahNumber) => {
        navigate(`/quran/${surahNumber}`);
    };

    const handleBookmark = (e, surah) => {
        e.stopPropagation();
        if (isBookmarked(surah.number, 1)) {
            removeBookmark(surah.number, 1);
        } else {
            addBookmark({
                surah: surah.number,
                ayah: 1,
                text: surah.name,
                surahName: surah.name
            });
        }
    };

    return (
        <div className="p-4 max-w-4xl mx-auto" dir="rtl">
            {/* Header */}
            <div className="mb-6">
                <h1 className="text-3xl font-bold text-primary mb-2 font-quran">القرآن الكريم</h1>
                <p className="text-noor-muted text-sm">كتاب الله - اقرأ وتدبر آياته</p>
            </div>

            {/* Search */}
            <div className="relative mb-6">
                <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-noor-muted" size={20} />
                <input
                    type="text"
                    placeholder="ابحث عن سورة بالاسم أو الرقم..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pe-12 ps-4 py-3 bg-noor-card border border-noor-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                />
            </div>

            {/* Surah List */}
            {loading ? (
                <div className="space-y-3">
                    {[...Array(5)].map((_, i) => <Skeleton key={i} variant="card" />)}
                </div>
            ) : (
                <div className="grid gap-3">
                    {filteredSurahs.map((surah) => {
                        const progress = getProgress(surah.number);
                        const bookmarked = isBookmarked(surah.number, 1);
                        const isMakki = surah.revelationType === 'Meccan';

                        return (
                            <Card
                                key={surah.number}
                                onClick={() => handleSurahClick(surah.number)}
                                className="group cursor-pointer hover:border-primary/50 transition-all"
                            >
                                <div className="flex items-center gap-4">
                                    {/* Surah Number Circle */}
                                    <div className="flex-shrink-0 relative w-14 h-14">
                                        <div className="absolute inset-0 border-2 border-primary/30 rounded-full rotate-45"></div>
                                        <div className="absolute inset-0 flex items-center justify-center">
                                            <span className="text-primary font-bold text-lg">{surah.number}</span>
                                        </div>
                                    </div>

                                    {/* Surah Info */}
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-start justify-between gap-2">
                                            <div>
                                                <h3 className="text-xl font-bold font-quran text-noor-text group-hover:text-primary transition-colors">
                                                    {surah.name}
                                                </h3>
                                                <p className="text-sm text-noor-muted">{surah.englishName}</p>
                                            </div>
                                            <button
                                                onClick={(e) => handleBookmark(e, surah)}
                                                className="p-2 hover:bg-noor-bg-secondary rounded-full transition-colors"
                                            >
                                                <Bookmark
                                                    size={18}
                                                    className={bookmarked ? 'fill-accent text-accent' : 'text-noor-muted'}
                                                />
                                            </button>
                                        </div>

                                        <div className="flex items-center gap-3 mt-2">
                                            {/* Revelation Type Badge */}
                                            <span className={`text-xs px-2 py-1 rounded-full ${isMakki
                                                ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400'
                                                : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400'
                                                }`}>
                                                {isMakki ? 'مكية' : 'مدنية'}
                                            </span>
                                            <span className="text-sm text-noor-muted">{surah.numberOfAyahs} آية</span>
                                        </div>

                                        {/* Progress bar */}
                                        {progress > 0 && (
                                            <div className="mt-3">
                                                <div className="h-1.5 bg-noor-border rounded-full overflow-hidden">
                                                    <div
                                                        className="h-full bg-gradient-to-r from-primary to-accent rounded-full transition-all"
                                                        style={{ width: `${Math.min(100, (progress / surah.numberOfAyahs) * 100)}%` }}
                                                    ></div>
                                                </div>
                                            </div>
                                        )}
                                    </div>

                                    {/* Bismillah Preview */}
                                    <div className="hidden md:block text-noor-muted font-quran text-lg">
                                        بِسْمِ اللَّهِ
                                    </div>
                                </div>
                            </Card>
                        );
                    })}
                </div>
            )}

            {/* No results */}
            {!loading && filteredSurahs.length === 0 && (
                <div className="text-center py-12">
                    <p className="text-noor-muted">لا توجد نتائج للبحث</p>
                </div>
            )}
        </div>
    );
};

export default Quran;