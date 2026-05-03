import { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowRight, Type } from 'lucide-react';
import { getSurahAyahs, getChapterInfo, TAFSEERS } from '../services/quranApi';
import useQuranStore from '../store/useQuranStore';
import useAudioPlayer from '../hooks/useAudioPlayer';
import Card from '../components/ui/Card';
import Skeleton from '../components/ui/Skeleton';
import QuranPlayer from '../components/quran/QuranPlayer';

const TAFSEER_OPTIONS = Object.values(TAFSEERS).map(t => ({
    id: t.id,
    name: t.name
}));

const SurahPage = () => {
    const { surahId } = useParams();
    const navigate = useNavigate();
    const surahNumber = parseInt(surahId);

    const currentReciter = useQuranStore((state) => state.currentReciter);
    const setReciter = useQuranStore((state) => state.setReciter);

    const {
        audioRef,
        isPlaying,
        currentTime,
        duration,
        currentAyah,
        isLoading,
        loadAudioOnly,
        togglePlay,
        stop,
        reset,
        seek
    } = useAudioPlayer();

    const [surah, setSurah] = useState(null);
    const [surahInfo, setSurahInfo] = useState(null);
    const [loading, setLoading] = useState(true);
    const [selectedAyah, setSelectedAyah] = useState(1);
    const [showReciterSelector, setShowReciterSelector] = useState(false);
    const [fontSize, setFontSize] = useState('medium');
    const [selectedTafseerId, setSelectedTafseerId] = useState(1);
    const [tafseerText, setTafseerText] = useState('');
    const [tafseerLoading, setTafseerLoading] = useState(false);
    const [tafseerError, setTafseerError] = useState('');

    useEffect(() => {
        const loadData = async () => {
            setLoading(true);
            // Reset audio state when changing surahs
            reset();
            try {
                const [ayahs, chapterInfo] = await Promise.all([
                    getSurahAyahs(surahNumber),
                    getChapterInfo(surahNumber)
                ]);
                setSurah(ayahs);
                setSurahInfo(chapterInfo);
                const firstAyah = ayahs?.[0]?.verse_number || 1;
                setSelectedAyah(firstAyah);
                // Small delay to ensure reset completes before loading new audio
                await new Promise(resolve => setTimeout(resolve, 100));
                await loadAudioOnly(currentReciter, surahNumber, firstAyah);
            } catch (error) {
                console.error('Failed to load surah data:', error);
            }
            setLoading(false);
        };

        if (surahNumber) {
            loadData();
        }
    }, [surahNumber, currentReciter, loadAudioOnly, reset]);

    useEffect(() => {
        const fetchTafseer = async () => {
            if (!surahNumber || !selectedAyah) return;
            setTafseerLoading(true);
            setTafseerError('');
            try {
                const response = await fetch(`http://api.quran-tafseer.com/tafseer/${selectedTafseerId}/${surahNumber}/${selectedAyah}`);
                if (!response.ok) {
                    throw new Error('Failed to fetch tafseer');
                }
                const data = await response.json();
                const text = data?.text
                    || data?.tafseer_text
                    || (Array.isArray(data) ? data[0]?.text : '')
                    || 'التفسير غير متاح حالياً.';
                setTafseerText(text);
            } catch (error) {
                console.error('Tafseer fetch failed:', error);
                setTafseerError('تعذر تحميل التفسير الآن.');
                setTafseerText('');
            } finally {
                setTafseerLoading(false);
            }
        };

        fetchTafseer();
    }, [surahNumber, selectedAyah, selectedTafseerId]);

    const handleAyahClick = (ayahNumber) => {
        setSelectedAyah(ayahNumber);
    };

    const handlePrevSurah = useCallback(() => {
        if (surahNumber > 1) {
            reset();
            navigate(`/quran/${surahNumber - 1}`);
        }
    }, [surahNumber, navigate, reset]);

    const handleNextSurah = useCallback(() => {
        if (surahNumber < 114) {
            reset();
            navigate(`/quran/${surahNumber + 1}`);
        }
    }, [surahNumber, navigate, reset]);

    const handleReciterChange = (reciterId) => {
        setReciter(reciterId);
        setShowReciterSelector(false);
        stop();
        loadAudioOnly(reciterId, surahNumber, selectedAyah || 1);
    };

    const handleTogglePlay = async () => {
        const audioEl = audioRef.current;
        if (!audioEl?.src) {
            await loadAudioOnly(currentReciter, surahNumber, selectedAyah || 1);
        }
        togglePlay();
    };

    const fontSizeClass = {
        small: 'text-base',
        medium: 'text-xl',
        large: 'text-2xl'
    };

    if (loading) {
        return (
            <div className="p-4 max-w-4xl mx-auto">
                <div className="space-y-4">
                    <Skeleton variant="rectangle" />
                    {[...Array(5)].map((_, i) => <Skeleton key={i} variant="card" />)}
                </div>
            </div>
        );
    }

    return (
        <div className="pb-32">
            {/* Header */}
            <div className="sticky top-0 bg-noor-bg z-20 border-b border-noor-border">
                <div className="max-w-4xl mx-auto p-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <button onClick={() => navigate('/quran')} className="p-2 hover:bg-noor-bg-secondary rounded-full transition-colors">
                            <ArrowRight size={20} />
                        </button>
                        <div>
                            <h1 className="text-xl font-bold text-primary">سورة {surahInfo?.name_arabic}</h1>
                            <p className="text-sm text-noor-muted">{surahInfo?.name_simple} • {surahInfo?.verses_count} آية</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-2">
                        <button onClick={() => setFontSize(fontSize === 'small' ? 'medium' : fontSize === 'medium' ? 'large' : 'small')} className="p-2 hover:bg-noor-bg-secondary rounded-full transition-colors">
                            <Type size={18} />
                        </button>
                    </div>
                </div>
            </div>

            {/* Bismillah */}
            {surahNumber !== 1 && surahNumber !== 9 && (
                <div className="text-center py-6">
                    <p className="quran-text text-2xl text-primary">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</p>
                </div>
            )}

            {/* Ayahs + Tafseer */}
            <div className="max-w-6xl mx-auto px-4">
                <div className="grid lg:grid-cols-[minmax(0,1fr)_360px] gap-6 items-start">
                    <div>
                        {surah?.map((ayah) => (
                            <Card
                                key={ayah.id}
                                className={`cursor-pointer transition-colors ${selectedAyah === ayah.verse_number ? 'border-primary bg-primary/5' : ''}`}
                            >
                                <div className="flex items-start justify-between gap-4">
                                    <div className="flex-1" onClick={() => handleAyahClick(ayah.verse_number)}>
                                        <p className={`quran-text ${fontSizeClass[fontSize]} leading-loose mb-2`}>{ayah.text_uthmani}</p>
                                        <span className="text-sm text-noor-muted">الآية {ayah.verse_number}</span>
                                    </div>
                                </div>
                            </Card>
                        ))}
                    </div>

                    <aside className="lg:sticky lg:top-24">
                        <Card className="p-5 border border-noor-border shadow-sm bg-noor-card max-h-[calc(100vh-8rem)] overflow-y-auto">
                            <div className="flex items-center justify-between gap-3 mb-3">
                                <h3 className="text-lg font-bold text-primary">تفسير الآية {selectedAyah}</h3>
                                <select
                                    value={selectedTafseerId}
                                    onChange={(e) => setSelectedTafseerId(Number(e.target.value))}
                                    className="text-xs bg-noor-bg-secondary border border-noor-border rounded-btn px-2 py-1"
                                >
                                    {TAFSEER_OPTIONS.map((option) => (
                                        <option key={option.id} value={option.id}>{option.name}</option>
                                    ))}
                                </select>
                            </div>
                            <p className="text-xs text-noor-muted mb-4">سورة {surahInfo?.name_arabic}</p>
                            <div className="bg-noor-bg-secondary rounded-btn p-3 mb-4">
                                <p className="quran-text text-lg leading-loose">{surah?.find(item => item.verse_number === selectedAyah)?.text_uthmani}</p>
                            </div>
                            {tafseerLoading ? (
                                <p className="text-sm leading-relaxed text-noor-text">جارٍ تحميل التفسير...</p>
                            ) : tafseerError ? (
                                <p className="text-sm leading-relaxed text-red-600">{tafseerError}</p>
                            ) : (
                                <p className="text-sm leading-relaxed text-noor-text">
                                    {tafseerText || 'التفسير قيد التحضير...'}
                                </p>
                            )}
                        </Card>
                    </aside>
                </div>
            </div>

            {/* Audio Player - key forces React to recreate element on surah change */}
            <audio key={`audio-${surahNumber}-${currentReciter}`} ref={audioRef} className="hidden" preload="auto" crossOrigin="anonymous" />
            <QuranPlayer
                key={`player-${surahNumber}-${currentReciter}`}
                isPlaying={isPlaying}
                currentTime={currentTime}
                duration={duration}
                currentAyah={currentAyah}
                reciter={currentReciter}
                onTogglePlay={handleTogglePlay}
                onStop={stop}
                onSeek={seek}
                onPrevSurah={handlePrevSurah}
                onNextSurah={handleNextSurah}
                onReciterChange={handleReciterChange}
                showReciterSelector={showReciterSelector}
                setShowReciterSelector={setShowReciterSelector}
                surahNumber={surahNumber}
                totalSurahs={114}
            />
        </div>
    );
};

export default SurahPage;