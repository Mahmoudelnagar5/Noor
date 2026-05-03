import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowRight, ChevronRight, ChevronLeft } from 'lucide-react';
import { AZKAR_CATEGORIES } from '../data/azkarData';
import ZikrCounter from '../components/azkar/ZikrCounter';
import useAzkarStore from '../store/useAzkarStore';
import Button from '../components/ui/Button';

const AzkarCategory = () => {
    const { categoryId } = useParams();
    const navigate = useNavigate();
    const [currentIndex, setCurrentIndex] = useState(0);
    const { getTodayProgress, incrementCount } = useAzkarStore();

    const category = AZKAR_CATEGORIES.find(c => c.id === categoryId);
    const todayProgress = getTodayProgress(categoryId);

    if (!category) {
        return (
            <div className="p-4 text-center">
                <p>القسم غير موجود</p>
                <Button onClick={() => navigate('/azkar')} className="mt-4">العودة</Button>
            </div>
        );
    }

    const currentZikr = category.azkar[currentIndex];
    const currentCount = todayProgress[currentIndex] || 0;
    const isComplete = currentCount >= currentZikr.count;

    const handleIncrement = () => {
        incrementCount(categoryId, currentIndex);
    };

    const handleNext = () => {
        if (currentIndex < category.azkar.length - 1) {
            setCurrentIndex(currentIndex + 1);
        }
    };

    const handlePrev = () => {
        if (currentIndex > 0) {
            setCurrentIndex(currentIndex - 1);
        }
    };

    const handleComplete = () => {
        if (currentIndex < category.azkar.length - 1) {
            setCurrentIndex(currentIndex + 1);
        }
    };

    const completedCount = category.azkar.filter((_, idx) => {
        const count = todayProgress[idx] || 0;
        return count >= category.azkar[idx].count;
    }).length;

    return (
        <div className="p-4 max-w-2xl mx-auto">
            {/* Header */}
            <div className="flex items-center gap-3 mb-6">
                <button onClick={() => navigate('/azkar')} className="p-2 hover:bg-noor-bg-secondary rounded-full transition-colors">
                    <ArrowRight size={20} />
                </button>
                <div>
                    <h1 className="text-xl font-bold text-primary">{category.name}</h1>
                    <p className="text-sm text-noor-muted">
                        {completedCount} / {category.total} مكتمل
                    </p>
                </div>
            </div>

            {/* Progress bar */}
            <div className="mb-6">
                <div className="h-2 bg-noor-border rounded-full overflow-hidden">
                    <div
                        className="h-full bg-gradient-to-r from-primary to-accent rounded-full transition-all"
                        style={{ width: `${(completedCount / category.total) * 100}%` }}
                    ></div>
                </div>
            </div>

            {/* Zikr content */}
            <div className="bg-noor-card rounded-card border border-noor-border p-6 mb-6">
                <p className="quran-text text-xl leading-loose text-center mb-4">
                    {currentZikr.text}
                </p>

                {currentZikr.translation && (
                    <p className="text-sm text-noor-muted text-center italic mb-2">
                        {currentZikr.translation}
                    </p>
                )}

                {currentZikr.reference && (
                    <p className="text-xs text-noor-muted text-center">
                        المصدر: {currentZikr.reference}
                    </p>
                )}
            </div>

            {/* Counter */}
            <ZikrCounter
                zikr={currentZikr}
                currentCount={currentCount}
                onIncrement={handleIncrement}
                onComplete={handleComplete}
            />

            {/* Navigation */}
            <div className="flex items-center justify-between mt-6">
                <button
                    onClick={handlePrev}
                    disabled={currentIndex === 0}
                    className="flex items-center gap-2 px-4 py-2 rounded-btn hover:bg-noor-bg-secondary disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                    <ChevronRight size={20} /> السابق
                </button>

                <span className="text-sm text-noor-muted">
                    {currentIndex + 1} / {category.azkar.length}
                </span>

                <button
                    onClick={handleNext}
                    disabled={currentIndex === category.azkar.length - 1}
                    className="flex items-center gap-2 px-4 py-2 rounded-btn hover:bg-noor-bg-secondary disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                    التالي <ChevronLeft size={20} />
                </button>
            </div>
        </div>
    );
};

export default AzkarCategory;