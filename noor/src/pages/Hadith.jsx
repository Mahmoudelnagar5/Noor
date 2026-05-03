import { useState } from 'react';
import { Search, BookOpen } from 'lucide-react';
import HadithCard from '../components/hadith/HadithCard';
import useHadithStore from '../store/useHadithStore';
import Card from '../components/ui/Card';
import CURATED_HADITHS from '../data/curatedHadiths';
import AvailableSoon from '../components/ui/AvailableSoon';
import { loadBukhariBook, loadMuslimBook } from '../utils/dataLoader';

// Hadith collections matching the image design
const HADITH_COLLECTIONS = [
    {
        id: 'bukhari',
        name: 'صحيح البخاري',
        fullName: 'الجامع المسند الصحيح المختصر من أمور رسول الله صلى الله عليه وسلم وسننه وأيامه',
        author: 'الإمام محمد بن إسماعيل البخاري',
        totalHadith: 7563,
        color: 'from-emerald-600 to-emerald-800',
        iconColor: 'text-emerald-100'
    },
    {
        id: 'muslim',
        name: 'صحيح مسلم',
        fullName: 'المسند الصحيح المختصر بنقل العدل عن العدل إلى رسول الله صلى الله عليه وسلم',
        author: 'الإمام مسلم بن الحجاج القشيري النيسابوري',
        totalHadith: 7563,
        color: 'from-blue-600 to-blue-800',
        iconColor: 'text-blue-100'
    },
    {
        id: 'tirmidhi',
        name: 'سنن الترمذي',
        fullName: 'الجامع الكبير',
        author: 'الإمام أبو عيسى محمد الترمذي',
        totalHadith: 3956,
        color: 'from-amber-600 to-amber-800',
        iconColor: 'text-amber-100'
    },
    {
        id: 'abudawud',
        name: 'سنن أبي داود',
        fullName: 'السنن',
        author: 'الإمام أبو داود سليمان بن الأشعث',
        totalHadith: 5274,
        color: 'from-purple-600 to-purple-800',
        iconColor: 'text-purple-100'
    },
    {
        id: 'nasai',
        name: 'سنن النسائي',
        fullName: 'المجتبى من السنن',
        author: 'الإمام أحمد بن شعيب النسائي',
        totalHadith: 5758,
        color: 'from-rose-600 to-rose-800',
        iconColor: 'text-rose-100'
    },
    {
        id: 'ibnmajah',
        name: 'سنن ابن ماجه',
        fullName: 'السنن',
        author: 'الإمام أبو عبد الله محمد بن يزيد ابن ماجه',
        totalHadith: 4341,
        color: 'from-teal-600 to-teal-800',
        iconColor: 'text-teal-100'
    }
];

const BOOK_NUMBERS = {
    bukhari: Array.from({ length: 97 }, (_, idx) => idx + 1),
    muslim: Array.from({ length: 57 }, (_, idx) => idx)
};

const Hadith = () => {
    const [selectedCollection, setSelectedCollection] = useState(null);
    const [selectedBook, setSelectedBook] = useState(null);
    const [bookHadiths, setBookHadiths] = useState([]);
    const [bookLoading, setBookLoading] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const { isBookmarked, addBookmark, removeBookmark } = useHadithStore();
    const availableCollections = new Set(['bukhari', 'muslim']);

    // Filter curated hadiths based on search
    const filteredHadiths = CURATED_HADITHS.filter(h =>
        h.text?.includes(searchQuery) ||
        h.narrator?.includes(searchQuery) ||
        h.collection?.includes(searchQuery)
    );

    const handleBookmark = (hadith, idx) => {
        const hadithWithId = { ...hadith, bookNumber: 1, hadithNumber: idx + 1 };
        if (isBookmarked('curated', 1, idx + 1)) {
            removeBookmark('curated', 1, idx + 1);
        } else {
            addBookmark({ ...hadithWithId, collection: hadith.collection });
        }
    };

    const handleBookSelect = async (collectionId, bookNumber) => {
        setSelectedBook(bookNumber);
        setBookLoading(true);
        const loader = collectionId === 'bukhari' ? loadBukhariBook : loadMuslimBook;
        const items = await loader(bookNumber);
        setBookHadiths(items);
        setBookLoading(false);
    };

    return (
        <div className="p-4 max-w-4xl mx-auto" dir="rtl">
            {/* Header */}
            {!selectedCollection ? (
                <>
                    <div className="mb-6">
                        <h1 className="text-3xl font-bold text-primary mb-2 font-quran">الأحاديث النبوية</h1>
                        <p className="text-noor-muted text-sm">صحاح الأحاديث وأمّهات الكتب</p>
                    </div>

                    {/* Search */}
                    <div className="relative mb-6">
                        <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-noor-muted" size={20} />
                        <input
                            type="text"
                            placeholder="ابحث في الأحاديث..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pe-12 ps-4 py-3 bg-noor-card border border-noor-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                        />
                    </div>

                    {/* Collections Grid */}
                    <div className="grid gap-4 md:grid-cols-2">
                        {HADITH_COLLECTIONS.map((collection) => (
                            <Card
                                key={collection.id}
                                onClick={() => setSelectedCollection(collection)}
                                className="group cursor-pointer hover:border-primary/50 transition-all overflow-hidden"
                            >
                                <div className={`bg-gradient-to-br ${collection.color} p-4 -m-4 mb-4`}>
                                    <div className="flex items-center justify-between">
                                        <div className={`w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center`}>
                                            <BookOpen className={collection.iconColor} size={24} />
                                        </div>
                                        <span className="text-white/80 text-sm">{collection.totalHadith.toLocaleString()} حديث</span>
                                    </div>
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-noor-text group-hover:text-primary transition-colors mb-1">
                                        {collection.name}
                                    </h3>
                                    <p className="text-xs text-noor-muted line-clamp-2 mb-2">{collection.fullName}</p>
                                    <p className="text-xs text-primary/70">{collection.author}</p>
                                </div>
                            </Card>
                        ))}
                    </div>

                    {/* Daily Hadith Section */}
                    <div className="mt-8">
                        <h2 className="text-xl font-bold text-primary mb-4 font-quran">أحاديث مختارة</h2>
                        {filteredHadiths.length === 0 ? (
                            <AvailableSoon />
                        ) : (
                            <div className="grid gap-3">
                                {filteredHadiths.slice(0, 5).map((hadith, idx) => (
                                    <HadithCard
                                        key={idx}
                                        hadith={{ ...hadith, bookNumber: 1, hadithNumber: idx + 1 }}
                                        isBookmarked={isBookmarked('curated', 1, idx + 1)}
                                        onBookmark={() => handleBookmark(hadith, idx)}
                                    />
                                ))}
                            </div>
                        )}
                    </div>
                </>
            ) : (
                /* Collection Detail View */
                <div className="space-y-4">
                    {/* Back Button & Header */}
                    <div className="flex items-center gap-4 mb-4">
                        <button
                            onClick={() => {
                                if (selectedBook !== null) {
                                    setSelectedBook(null);
                                    setBookHadiths([]);
                                } else {
                                    setSelectedCollection(null);
                                }
                            }}
                            className="p-2 hover:bg-noor-bg-secondary rounded-xl transition-colors"
                        >
                            ← العودة
                        </button>
                        <div>
                            <h1 className="text-2xl font-bold text-primary font-quran">{selectedCollection.name}</h1>
                            <p className="text-sm text-noor-muted">{selectedCollection.author}</p>
                        </div>
                    </div>

                    {/* Collection Info Card */}
                    <Card className={`bg-gradient-to-r ${selectedCollection.color} text-white`}>
                        <div className="flex items-center justify-between">
                            <div>
                                <h3 className="text-xl font-bold mb-1">{selectedCollection.name}</h3>
                                <p className="text-white/80 text-sm">{selectedCollection.totalHadith.toLocaleString()} حديث</p>
                            </div>
                            <BookOpen className="opacity-50" size={48} />
                        </div>
                    </Card>

                    {!availableCollections.has(selectedCollection.id) && <AvailableSoon />}

                    {availableCollections.has(selectedCollection.id) && selectedBook === null && (
                        <div className="space-y-2">
                            {BOOK_NUMBERS[selectedCollection.id].map((bookNum) => (
                                <Card
                                    key={bookNum}
                                    onClick={() => handleBookSelect(selectedCollection.id, bookNum)}
                                    className="cursor-pointer hover:border-primary/50 transition-all"
                                >
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold">
                                                {bookNum}
                                            </div>
                                            <div>
                                                <h4 className="font-medium text-noor-text">كتاب {bookNum}</h4>
                                                <p className="text-sm text-noor-muted">عرض الأحاديث</p>
                                            </div>
                                        </div>
                                        <span className="text-noor-muted">←</span>
                                    </div>
                                </Card>
                            ))}
                        </div>
                    )}

                    {availableCollections.has(selectedCollection.id) && selectedBook !== null && (
                        <div className="space-y-3">
                            {bookLoading && (
                                <p className="text-center text-noor-muted py-8">جاري تحميل الأحاديث...</p>
                            )}
                            {!bookLoading && bookHadiths.length === 0 && <AvailableSoon />}
                            {!bookLoading && bookHadiths.map((hadith, idx) => {
                                const hadithNumber = hadith.hadithNumber || idx + 1;
                                const bookmarked = isBookmarked(selectedCollection.id, selectedBook, hadithNumber);
                                return (
                                    <HadithCard
                                        key={`${selectedCollection.id}-${selectedBook}-${idx}`}
                                        hadith={{ ...hadith, bookNumber: selectedBook, hadithNumber }}
                                        isBookmarked={bookmarked}
                                        onBookmark={() => {
                                            if (bookmarked) {
                                                removeBookmark(selectedCollection.id, selectedBook, hadithNumber);
                                            } else {
                                                addBookmark({ ...hadith, collection: selectedCollection.name, bookNumber: selectedBook, hadithNumber });
                                            }
                                        }}
                                    />
                                );
                            })}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default Hadith;