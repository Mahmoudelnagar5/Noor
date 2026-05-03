import { useMemo } from 'react';
import CURATED_AYAHS from '../data/curatedAyahs';
import CURATED_HADITHS from '../data/curatedHadiths';

// Simple hash function for deterministic selection
const hashString = (str) => {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        const char = str.charCodeAt(i);
        hash = ((hash << 5) - hash) + char;
        hash = hash & hash; // Convert to 32bit integer
    }
    return Math.abs(hash);
};

const useDailyQuote = () => {
    const quote = useMemo(() => {
        const today = new Date().toDateString();
        const cached = localStorage.getItem(`daily_quote_${today}`);

        if (cached) {
            return JSON.parse(cached);
        }

        const seed = hashString(today);
        const isAyah = seed % 2 === 0;

        let quote;
        if (isAyah) {
            const ayah = CURATED_AYAHS[seed % CURATED_AYAHS.length];
            quote = { type: 'ayah', ...ayah };
        } else {
            const hadith = CURATED_HADITHS[seed % CURATED_HADITHS.length];
            quote = { type: 'hadith', ...hadith };
        }

        localStorage.setItem(`daily_quote_${today}`, JSON.stringify(quote));
        return quote;
    }, []);

    return quote;
};

export default useDailyQuote;