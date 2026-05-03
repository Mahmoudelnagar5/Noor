import { Play, Pause, SkipBack, SkipForward, Volume2 } from 'lucide-react';
import { formatCountdown } from '../../utils/formatters';
import { RECITERS } from '../../services/quranApi';

// Convert RECITERS object to array for display
const recitersList = Object.values(RECITERS);

const QuranPlayer = ({
    isPlaying,
    currentTime,
    duration,
    currentAyah,
    reciter,
    onTogglePlay,
    onSeek,
    onPrevSurah,
    onNextSurah,
    onReciterChange,
    showReciterSelector,
    setShowReciterSelector,
    surahNumber,
    totalSurahs
}) => {
    if (!surahNumber) return null;

    const currentReciterInfo = recitersList.find(r => r.id === reciter);

    return (
        <>
            {/* Compact Player bar */}
            <div className="fixed bottom-16 lg:bottom-0 left-0 right-0 lg:right-72 z-30 px-3 pb-3">
                <div className="bg-noor-card border border-noor-border shadow-lg rounded-2xl px-3 py-2">
                    {/* Progress bar */}
                    <div className="mb-2 relative" dir="ltr">
                        <div className="w-full h-1.5 bg-noor-border rounded-full overflow-hidden">
                            <div
                                className="h-full bg-gradient-to-r from-primary to-accent rounded-full transition-all"
                                style={{ width: `${duration > 0 ? (currentTime / duration) * 100 : 0}%` }}
                            ></div>
                        </div>
                        <input
                            type="range"
                            min="0"
                            max={duration || 1}
                            value={currentTime || 0}
                            onChange={(e) => onSeek(parseFloat(e.target.value))}
                            onInput={(e) => onSeek(parseFloat(e.target.value))}
                            step="0.1"
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                            dir="ltr"
                        />
                        <div
                            className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-primary rounded-full shadow-lg border-2 border-white pointer-events-none transition-all"
                            style={{ left: `calc(${duration > 0 ? (currentTime / duration) * 100 : 0}% - 8px)` }}
                        ></div>
                    </div>

                    <div className="flex items-center justify-between gap-2">
                        {/* Controls */}
                        <div className="flex items-center gap-2">
                            <button
                                onClick={onPrevSurah}
                                disabled={surahNumber <= 1}
                                className={`p-1 rounded-full transition-colors ${surahNumber <= 1
                                    ? 'opacity-30 cursor-not-allowed'
                                    : 'hover:bg-noor-bg-secondary'
                                    }`}
                            >
                                <SkipBack size={18} className="text-noor-text" />
                            </button>
                            <button
                                onClick={onTogglePlay}
                                className="w-9 h-9 bg-primary text-white rounded-full flex items-center justify-center hover:bg-primary-hover transition-colors shadow-md"
                            >
                                {isPlaying ? <Pause size={18} /> : <Play size={18} />}
                            </button>
                            <button
                                onClick={onNextSurah}
                                disabled={surahNumber >= totalSurahs}
                                className={`p-1 rounded-full transition-colors ${surahNumber >= totalSurahs
                                    ? 'opacity-30 cursor-not-allowed'
                                    : 'hover:bg-noor-bg-secondary'
                                    }`}
                            >
                                <SkipForward size={18} className="text-noor-text" />
                            </button>
                        </div>

                        {/* Reciter */}
                        <div className="flex-1 min-w-0 text-center">
                            <button
                                type="button"
                                onClick={() => setShowReciterSelector(true)}
                                className="w-full text-[11px] font-medium truncate hover:text-primary transition-colors"
                            >
                                {currentReciterInfo?.name || 'اختيار القارئ'}
                            </button>
                        </div>

                        {/* Time + Volume */}
                        <div className="flex items-center gap-2">
                            <span className="text-[11px] text-noor-muted" dir="ltr">
                                {formatCountdown(Math.floor(currentTime || 0))} / {formatCountdown(Math.floor(duration || 0))}
                            </span>
                            <button className="p-1 hover:bg-noor-bg-secondary rounded-full transition-colors">
                                <Volume2 size={16} className="text-noor-muted" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Reciter selector modal */}
            {showReciterSelector && (
                <div
                    className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
                    onClick={() => setShowReciterSelector(false)}
                >
                    <div
                        className="bg-noor-card rounded-card max-w-md w-full max-h-[80vh] overflow-y-auto"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="p-4 border-b border-noor-border">
                            <h3 className="text-lg font-bold">اختيار القارئ</h3>
                        </div>
                        <div className="p-4 grid gap-3">
                            {recitersList.map((r) => (
                                <button
                                    key={r.id}
                                    onClick={() => {
                                        onReciterChange(r.id);
                                        setShowReciterSelector(false);
                                    }}
                                    className={`flex items-center gap-3 p-3 rounded-btn transition-colors ${reciter === r.id
                                        ? 'bg-primary text-white'
                                        : 'hover:bg-noor-bg-secondary'
                                        }`}
                                >
                                    <div className="w-10 h-10 bg-noor-bg-secondary rounded-full flex items-center justify-center">
                                        🎙️
                                    </div>
                                    <div className="text-start flex-1">
                                        <p className="font-medium">{r.name}</p>
                                        <p className="text-sm opacity-75">
                                            {r.nameEn} - {r.styleAr}
                                        </p>
                                    </div>
                                    {reciter === r.id && <span className="text-success">✓</span>}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default QuranPlayer;