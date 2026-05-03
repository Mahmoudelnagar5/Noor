import { useState } from 'react';
import useQuranStore from '../../store/useQuranStore';
import { Bookmark, Copy, Share2 } from 'lucide-react';
import { shareContent } from '../../utils/formatters';

const AyahDisplay = ({ surah, ayah, text, tajweedData, onWordClick, fontSize = 'medium' }) => {
    const { addBookmark, removeBookmark, isBookmarked } = useQuranStore();
    const [showMenu, setShowMenu] = useState(false);

    const bookmarked = isBookmarked(surah, ayah);

    const fontSizes = {
        small: 'text-lg',
        medium: 'text-xl',
        large: 'text-2xl',
    };

    const handleCopy = () => {
        navigator.clipboard.writeText(text);
        setShowMenu(false);
    };

    const handleShare = () => {
        shareContent('آية من القرآن الكريم', text, window.location.href);
        setShowMenu(false);
    };

    const handleBookmark = () => {
        if (bookmarked) {
            removeBookmark(surah, ayah);
        } else {
            addBookmark({ surah, ayah, text });
        }
        setShowMenu(false);
    };

    const renderText = () => {
        if (tajweedData) {
            // Render with tajweed colors
            return tajweedData.segments?.map((segment, idx) => (
                <span key={idx} className={`tajweed-${segment.color || 'default'}`}>
                    {segment.text}
                </span>
            ));
        }
        return text;
    };

    return (
        <div className="relative group py-4 border-b border-noor-border last:border-0">
            <div className="flex items-start gap-4">
                {/* Ayah number */}
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-sm font-bold">
                    {ayah}
                </div>

                {/* Text */}
                <div className="flex-1">
                    <p
                        className={`quran-text leading-loose ${fontSizes[fontSize]} cursor-pointer hover:text-primary transition-colors`}
                        onClick={() => onWordClick?.(surah, ayah)}
                        onContextMenu={(e) => { e.preventDefault(); setShowMenu(!showMenu); }}
                    >
                        {renderText()}
                    </p>
                </div>
            </div>

            {/* Action buttons */}
            <div className="flex items-center gap-2 mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
                <button onClick={handleBookmark} className="p-2 hover:bg-noor-bg-secondary rounded-full transition-colors">
                    <Bookmark size={16} className={bookmarked ? 'fill-accent text-accent' : 'text-noor-muted'} />
                </button>
                <button onClick={handleCopy} className="p-2 hover:bg-noor-bg-secondary rounded-full transition-colors">
                    <Copy size={16} className="text-noor-muted" />
                </button>
                <button onClick={handleShare} className="p-2 hover:bg-noor-bg-secondary rounded-full transition-colors">
                    <Share2 size={16} className="text-noor-muted" />
                </button>
            </div>

            {/* Context menu */}
            {showMenu && (
                <div className="absolute end-4 top-4 bg-noor-card shadow-lg rounded-lg border border-noor-border z-10">
                    <button onClick={handleCopy} className="w-full px-4 py-2 text-start hover:bg-noor-bg-secondary flex items-center gap-2">
                        <Copy size={14} /> نسخ
                    </button>
                    <button onClick={handleBookmark} className="w-full px-4 py-2 text-start hover:bg-noor-bg-secondary flex items-center gap-2">
                        <Bookmark size={14} /> {bookmarked ? 'إزالة العلامة' : 'علامة مرجعية'}
                    </button>
                    <button onClick={handleShare} className="w-full px-4 py-2 text-start hover:bg-noor-bg-secondary flex items-center gap-2">
                        <Share2 size={14} /> مشاركة
                    </button>
                </div>
            )}
        </div>
    );
};

export default AyahDisplay;