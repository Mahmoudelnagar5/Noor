import { useState } from 'react';

const ZikrCounter = ({ zikr, currentCount, onIncrement, onComplete }) => {
    const [animating, setAnimating] = useState(false);

    const progress = (currentCount / zikr.count) * 100;
    const isComplete = currentCount >= zikr.count;

    const handleIncrement = () => {
        if (isComplete) return;

        setAnimating(true);
        setTimeout(() => setAnimating(false), 200);

        onIncrement();

        if (currentCount + 1 >= zikr.count) {
            setTimeout(() => onComplete?.(), 500);
        }
    };

    const circumference = 2 * Math.PI * 54;
    const offset = circumference - (progress / 100) * circumference;

    return (
        <div className="flex flex-col items-center gap-6 py-8">
            {/* Counter button */}
            <button
                onClick={handleIncrement}
                disabled={isComplete}
                className={`relative w-40 h-40 rounded-full flex items-center justify-center transition-all duration-200 ${isComplete
                        ? 'bg-success text-white cursor-default'
                        : 'bg-primary text-white active:scale-95 hover:bg-primary-hover shadow-xl'
                    } ${animating ? 'scale-95' : ''}`}
            >
                <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 120 120">
                    <circle
                        cx="60"
                        cy="60"
                        r="54"
                        stroke="currentColor"
                        strokeWidth="4"
                        fill="none"
                        className="text-white/20"
                    />
                    <circle
                        cx="60"
                        cy="60"
                        r="54"
                        stroke="currentColor"
                        strokeWidth="4"
                        fill="none"
                        strokeDasharray={circumference}
                        strokeDashoffset={offset}
                        strokeLinecap="round"
                        className="transition-all duration-300"
                    />
                </svg>

                <div className="text-center z-10">
                    {isComplete ? (
                        <span className="text-4xl">✓</span>
                    ) : (
                        <>
                            <span className="text-4xl font-bold block">{zikr.count - currentCount}</span>
                            <span className="text-sm opacity-75">متبقي</span>
                        </>
                    )}
                </div>
            </button>

            {/* Progress info */}
            <div className="text-center">
                <p className="text-noor-muted">
                    {currentCount} / {zikr.count} مرات
                </p>
            </div>
        </div>
    );
};

export default ZikrCounter;