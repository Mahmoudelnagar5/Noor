import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { RECITERS, TAFSEERS } from '../services/quranApi';

const useQuranStore = create(
    persist(
        (set, get) => ({
            bookmarks: [],
            readingProgress: {},
            currentReciter: RECITERS.ALAFAASY?.id || 7,
            currentTafseer: TAFSEERS.MUYASSAR.id,
            fontSize: 'medium',
            showTafseer: false,
            showTranslation: false,

            addBookmark: (ayah) => {
                const bookmarks = get().bookmarks;
                const exists = bookmarks.find(b => b.surah === ayah.surah && b.ayah === ayah.ayah);
                if (!exists) {
                    set({
                        bookmarks: [...bookmarks, {
                            ...ayah,
                            date: new Date().toISOString()
                        }]
                    });
                }
            },

            removeBookmark: (surah, ayah) => {
                set({
                    bookmarks: get().bookmarks.filter(b => !(b.surah === surah && b.ayah === ayah))
                });
            },

            isBookmarked: (surah, ayah) => {
                return get().bookmarks.some(b => b.surah === surah && b.ayah === ayah);
            },

            updateProgress: (surah, ayah) => {
                set({
                    readingProgress: {
                        ...get().readingProgress,
                        [surah]: ayah
                    }
                });
            },

            getProgress: (surah) => {
                return get().readingProgress[surah] || 0;
            },

            setReciter: (id) => set({ currentReciter: id }),

            setTafseer: (id) => set({ currentTafseer: id }),

            toggleTafseer: () => set((state) => ({ showTafseer: !state.showTafseer })),

            toggleTranslation: () => set((state) => ({ showTranslation: !state.showTranslation })),

            setFontSize: (size) => set({ fontSize: size }),

            // Get current reciter info
            getCurrentReciter: () => {
                return Object.values(RECITERS).find(r => r.id === get().currentReciter) || RECITERS.ALAFAASY;
            },

            // Get current tafseer info
            getCurrentTafseer: () => {
                return Object.values(TAFSEERS).find(t => t.id === get().currentTafseer) || TAFSEERS.MUYASSAR;
            },

            // Get all reciters list
            getRecitersList: () => Object.values(RECITERS),

            // Get all tafseers list
            getTafseersList: () => Object.values(TAFSEERS),
        }),
        {
            name: 'quran-store',
            partialize: (state) => ({
                bookmarks: state.bookmarks,
                readingProgress: state.readingProgress,
                currentReciter: state.currentReciter,
                currentTafseer: state.currentTafseer,
                fontSize: state.fontSize,
                showTafseer: state.showTafseer,
                showTranslation: state.showTranslation
            }),
        }
    )
);

export default useQuranStore;