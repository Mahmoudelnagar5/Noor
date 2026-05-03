import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowRight, BookOpen } from 'lucide-react';
import { getSurahAyahs, getChapterInfo, getTafseerFromTafseerCom, TAFSEERS } from '../services/quranApi';
import useQuranStore from '../store/useQuranStore';
import Card from '../components/ui/Card';
import Skeleton from '../components/ui/Skeleton';

const TafseerSurah = () => {
    const { surahId } = useParams();
    const navigate = useNavigate();
    const surahNumber = parseInt(surahId);

    const currentTafseer = useQuranStore((state) => state.currentTafseer);
    const setTafseer = useQuranStore((state) => state.setTafseer);

    const [surah, setSurah] = useState(null);
    const [surahInfo, setSurahInfo] = useState(null);
    const [tafseerData, setTafseerData] = useState({});
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('verses');
    const [showTafseerSelector, setShowTafseerSelector] = useState(false);

    const tafseersList = Object.values(TAFSEERS);
    const currentTafseerInfo = tafseersList.find(t => t.id === currentTafseer) || TAFSEERS.MUYASSAR;

    useEffect(() => {
        const loadData = async () => {
            setLoading(true);
            try {
                // Fetch surah info and ayahs
                const [ayahs, chapterInfo] = await Promise.all([
                    getSurahAyahs(surahNumber),
                    getChapterInfo(surahNumber)
                ]);

                setSurah(ayahs);
                setSurahInfo(chapterInfo);

                // Fetch tafseer for each ayah
                const tafseerMap = {};
                for (const ayah of ayahs) {
                    try {
                        const tafseer = await getTafseerFromTafseerCom(
                            currentTafseer,
                            surahNumber,
                            ayah.verse_number
                        );
                        tafseerMap[ayah.verse_number] = tafseer;
                    } catch (e) {
                        console.error(`Failed to load tafseer for ayah ${ayah.verse_number}:`, e);
                        tafseerMap[ayah.verse_number] = null;
                    }
                }
                setTafseerData(tafseerMap);
            } catch (error) {
                console.error('Failed to load surah data:', error);
            }
            setLoading(false);
        };

        if (surahNumber) {
            loadData();
        }
    }, [surahNumber, currentTafseer]);

    const handleTafseerChange = (tafseerId) => {
        setTafseer(tafseerId);
        setShowTafseerSelector(false);
    };

    if (loading) {
        return (
            <div className="p-4 max-w-4xl mx-auto">
                <div className="space-y-4">
                    <Skeleton variant="rectangle" />
                    {[...Array(3)].map((_, i) => <Skeleton key={i} variant="card" />)}
                </div>
            </div>
        );
    }

    return (
        <div className="p-4 max-w-4xl mx-auto space-y-6">
            {/* Header */}
            <div className="flex items-center gap-3">
                <button onClick={() => navigate('/tafseer')} className="p-2 hover:bg-noor-bg-secondary rounded-full transition-colors">
                    <ArrowRight size={20} />
                </button>
                <div className="flex-1">
                    <h1 className="text-xl font-bold text-primary">تفسير سورة {surahInfo?.name_arabic}</h1>
                    <p className="text-sm text-noor-muted">{surahInfo?.name_simple}</p>
                </div>
                <button
                    onClick={() => setShowTafseerSelector(true)}
                    className="flex items-center gap-2 px-3 py-2 bg-primary/10 rounded-btn hover:bg-primary/20 transition-colors"
                >
                    <BookOpen size={18} className="text-primary" />
                    <span className="text-sm font-medium">{currentTafseerInfo.name}</span>
                </button>
            </div>

            {/* Tabs */}
            <div className="flex gap-2 overflow-x-auto">
                {[
                    { id: 'overview', label: 'المعنى الإجمالي' },
                    { id: 'verses', label: 'تفسير الآيات' },
                ].map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`px-4 py-2 rounded-btn font-medium whitespace-nowrap transition-colors ${activeTab === tab.id
                            ? 'bg-primary text-white'
                            : 'bg-noor-card hover:bg-noor-bg-secondary'
                            }`}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* Content */}
            {activeTab === 'overview' && (
                <Card>
                    <h3 className="font-bold text-lg mb-3">معلومات السورة</h3>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <p className="text-sm text-noor-muted">الاسم</p>
                            <p className="font-medium">{surahInfo?.name_arabic}</p>
                        </div>
                        <div>
                            <p className="text-sm text-noor-muted">عدد الآيات</p>
                            <p className="font-medium">{surahInfo?.verses_count}</p>
                        </div>
                        <div>
                            <p className="text-sm text-noor-muted">نوع السورة</p>
                            <p className="font-medium">{surahInfo?.revelation_place === 'makkah' ? 'مكية' : 'مدنية'}</p>
                        </div>
                        <div>
                            <p className="text-sm text-noor-muted">التفسير المختار</p>
                            <p className="font-medium">{currentTafseerInfo.name}</p>
                        </div>
                    </div>
                    <div className="mt-4 pt-3 border-t border-noor-border">
                        <p className="text-sm text-noor-muted">المؤلف: {currentTafseerInfo.author}</p>
                        <p className="text-sm text-noor-muted">الكتاب: {currentTafseerInfo.book_name}</p>
                    </div>
                </Card>
            )}

            {activeTab === 'verses' && (
                <div className="space-y-4">
                    {surah?.map((ayah) => (
                        <Card key={ayah.id}>
                            <div className="bg-accent/10 rounded-btn p-3 mb-3">
                                <p className="quran-text text-lg leading-loose">{ayah.text_uthmani}</p>
                                <span className="text-sm text-noor-muted mt-2 block">الآية {ayah.verse_number}</span>
                            </div>
                            {tafseerData[ayah.verse_number] ? (
                                <div>
                                    <p className="text-sm leading-relaxed text-noor-text">
                                        {tafseerData[ayah.verse_number].text}
                                    </p>
                                    <div className="mt-3 pt-2 border-t border-noor-border">
                                        <span className="text-xs text-noor-muted">
                                            المصدر: {tafseerData[ayah.verse_number].tafseer_name || currentTafseerInfo.name}
                                        </span>
                                    </div>
                                </div>
                            ) : (
                                <p className="text-sm text-noor-muted">التفسير قيد التحميل...</p>
                            )}
                        </Card>
                    ))}
                </div>
            )}

            {/* Tafseer Selector Modal */}
            {showTafseerSelector && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setShowTafseerSelector(false)}>
                    <div className="bg-noor-card rounded-card max-w-md w-full max-h-[80vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
                        <div className="p-4 border-b border-noor-border">
                            <h3 className="text-lg font-bold">اختيار التفسير</h3>
                        </div>
                        <div className="p-4 grid gap-3">
                            {tafseersList.map((t) => (
                                <button
                                    key={t.id}
                                    onClick={() => handleTafseerChange(t.id)}
                                    className={`flex items-start gap-3 p-3 rounded-btn transition-colors text-start ${currentTafseer === t.id ? 'bg-primary text-white' : 'hover:bg-noor-bg-secondary'
                                        }`}
                                >
                                    <div className="w-10 h-10 bg-noor-bg-secondary rounded-full flex items-center justify-center flex-shrink-0">
                                        📖
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="font-medium truncate">{t.name}</p>
                                        <p className="text-sm opacity-75 truncate">{t.author}</p>
                                        <p className="text-xs opacity-50 truncate">{t.book_name}</p>
                                    </div>
                                    {currentTafseer === t.id && <span className="text-success flex-shrink-0">✓</span>}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default TafseerSurah;