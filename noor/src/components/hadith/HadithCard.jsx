import { Bookmark, Share2 } from 'lucide-react';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import { shareContent } from '../../utils/formatters';

const HadithCard = ({ hadith, onBookmark, isBookmarked }) => {
    const handleShare = () => {
        shareContent('حديث شريف', hadith.text, window.location.href);
    };

    return (
        <Card className="space-y-3">
            <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                    <Badge variant="accent">{hadith.collection}</Badge>
                    <Badge variant="success">{hadith.grade}</Badge>
                </div>
                <div className="flex items-center gap-1">
                    <button onClick={() => onBookmark?.()} className="p-2 hover:bg-noor-bg-secondary rounded-full transition-colors">
                        <Bookmark size={18} className={isBookmarked ? 'fill-accent text-accent' : 'text-noor-muted'} />
                    </button>
                    <button onClick={handleShare} className="p-2 hover:bg-noor-bg-secondary rounded-full transition-colors">
                        <Share2 size={18} className="text-noor-muted" />
                    </button>
                </div>
            </div>

            <p className="text-lg leading-relaxed">{hadith.text}</p>

            <div className="flex items-center justify-between text-sm text-noor-muted pt-2 border-t border-noor-border">
                <span>الراوي: {hadith.narrator}</span>
                {hadith.bookNumber && <span>كتاب {hadith.bookNumber}</span>}
            </div>
        </Card>
    );
};

export default HadithCard;