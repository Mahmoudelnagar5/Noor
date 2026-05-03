import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useHadithStore = create(
    persist(
        (set, get) => ({
            bookmarkedHadiths: [],

            addBookmark: (hadith) => {
                const bookmarks = get().bookmarkedHadiths;
                const exists = bookmarks.find(b =>
                    b.collection === hadith.collection &&
                    b.bookNumber === hadith.bookNumber &&
                    b.hadithNumber === hadith.hadithNumber
                );

                if (!exists) {
                    set({
                        bookmarkedHadiths: [...bookmarks, {
                            ...hadith,
                            bookmarkedAt: new Date().toISOString()
                        }]
                    });
                }
            },

            removeBookmark: (collection, bookNumber, hadithNumber) => {
                set({
                    bookmarkedHadiths: get().bookmarkedHadiths.filter(b =>
                        !(b.collection === collection &&
                            b.bookNumber === bookNumber &&
                            b.hadithNumber === hadithNumber)
                    )
                });
            },

            isBookmarked: (collection, bookNumber, hadithNumber) => {
                return get().bookmarkedHadiths.some(b =>
                    b.collection === collection &&
                    b.bookNumber === bookNumber &&
                    b.hadithNumber === hadithNumber
                );
            },
        }),
        {
            name: 'hadith-store',
        }
    )
);

export default useHadithStore;