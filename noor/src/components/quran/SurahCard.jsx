import { Bookmark } from 'lucide-react';
import Card from '../ui/Card';
import Badge from '../ui/Badge';

const SurahCard = ({ surah, progress, onClick, onBookmark }) => {
    const isMakki = surah.revelationType === 'Meccan';

    return (
        <Card onClick={onClick} className="group">
            <div className="flex items-start gap-4">
                {/* Number circle */}
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold">
                    {surah.number}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                        <div>
                            <h3 className="text-lg font-bold text-primary group-hover:text-primary-hover transition-colors">
                                {surah.name}
                            </h3>
                            <p className="text-sm text-noor-muted">{surah.englishName}</p>
                        </div>
                        <button
                            onClick={(e) => { e.stopPropagation(); onBookmark?.(); }}
                            className="p-2 hover:bg-noor-bg-secondary rounded-full transition-colors"
                        >
                            <Bookmark size={18} className="text-noor-muted hover:text-accent" />
                        </button>
                    </div>

                    <div className="flex items-center gap-2 mt-2">
                        <Badge variant={isMakki ? 'makki' : 'madani'}>
                            {isMakki ? 'مكية' : 'مدنية'}
                        </Badge>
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
            </div>
        </Card>
    );
};

export default SurahCard;