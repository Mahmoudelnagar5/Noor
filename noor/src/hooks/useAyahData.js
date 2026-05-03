import { useState, useEffect, useCallback } from 'react';
import { buildCompleteAyahData } from '../services/quranApi';
import useQuranStore from '../store/useQuranStore';

/**
 * Custom hook for fetching complete ayah data with audio and tafseer
 * @param {number} surah - Surah number (1-114)
 * @param {number} ayah - Ayah number within the surah
 * @returns {Object} - { data, loading, error, refetch }
 */
export const useAyahData = (surah, ayah) => {
    const { currentReciter, currentTafseer } = useQuranStore();
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchData = useCallback(async () => {
        if (!surah || !ayah) {
            setData(null);
            setLoading(false);
            return;
        }

        try {
            setLoading(true);
            setError(null);

            const verseKey = `${surah}:${ayah}`;

            const completeData = await buildCompleteAyahData(verseKey, {
                reciterId: currentReciter,
                tafseerId: currentTafseer
            });

            setData(completeData);
        } catch (err) {
            console.error('Error fetching ayah data:', err);
            setError(err instanceof Error ? err.message : 'Failed to load ayah data');
        } finally {
            setLoading(false);
        }
    }, [surah, ayah, currentReciter, currentTafseer]);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    return { data, loading, error, refetch: fetchData };
};

/**
 * Custom hook for fetching a list of ayahs in a surah
 * @param {number} surah - Surah number (1-114)
 * @param {Object} options - Additional options
 * @returns {Object} - { ayahs, loading, error, refetch }
 */
export const useSurahAyahs = (surah, options = {}) => {
    const { includeTafseer = false, includeAudio = false } = options;
    const [ayahs, setAyahs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchAyahs = useCallback(async () => {
        if (!surah) {
            setAyahs([]);
            setLoading(false);
            return;
        }

        try {
            setLoading(true);
            setError(null);

            // For now, using local data - can be extended to use API
            const localData = await import(`../data/quran/quran.json`);
            const surahAyahs = localData.default.filter(a => a.surah === surah);

            setAyahs(surahAyahs);
        } catch (err) {
            console.error('Error fetching surah ayahs:', err);
            setError(err instanceof Error ? err.message : 'Failed to load surah data');
        } finally {
            setLoading(false);
        }
    }, [surah]);

    useEffect(() => {
        fetchAyahs();
    }, [fetchAyahs]);

    return { ayahs, loading, error, refetch: fetchAyahs };
};


