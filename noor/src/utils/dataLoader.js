const normalizeRevelationType = (value) => {
    if (!value) return 'Meccan';
    if (value.includes('مكي') || value.toLowerCase().includes('mecca')) return 'Meccan';
    if (value.includes('مدني') || value.toLowerCase().includes('medina')) return 'Medinan';
    return value;
};

const normalizeSurahsList = (data) => {
    const rawList = data?.data?.surahs || data?.surahs || [];
    return rawList.map((surah) => ({
        number: surah.number || surah.surahNumber,
        name: surah.name || surah.arabicName,
        englishName: surah.englishName || surah.latinName,
        numberOfAyahs: surah.ayahsNumber || surah.totalVerses,
        revelationType: normalizeRevelationType(surah.revelationType || surah.placeRevealed || ''),
        surahInfo: surah.surahInfo || ''
    }));
};

// Lazy load Quran data
export const loadSurahsList = async () => {
    const data = await import('../data/quran/surahs_name.json');
    return normalizeSurahsList(data.default);
};

export const loadSurah = async (surahNumber) => {
    const data = await import('../data/quran/quran_hafs.json');
    return data.default
        .filter((ayah) => ayah.sura_no === surahNumber)
        .map((ayah) => ({
            surah: ayah.sura_no,
            ayah: ayah.aya_no,
            text: (ayah.aya_text_emlaey || ayah.aya_text || '').trim()
        }));
};

export const loadSurahHafs = async (surahNumber) => {
    const data = await import('../data/quran/quran_hafs.json');
    return data.default.filter((ayah) => ayah.sura_no === surahNumber);
};

export const loadJuz = async () => {
    return (await import('../data/quran/juz.json')).default;
};

export const loadTajweedAya = async (surahNum) => {
    try {
        const padded = String(surahNum).padStart(3, '0');
        const data = await import(`../data/quran_data/tajweed_aya/sura_${padded}.json`);
        return data.default;
    } catch {
        return null;
    }
};

export const loadWordTasreef = async (surahNum, ayahNum) => {
    try {
        const data = await import(`../data/quran_data/word_tasreef/${surahNum}_${ayahNum}.json`);
        return data.default;
    } catch {
        return null;
    }
};

export const loadWordEerab = async (surahNum, ayahNum) => {
    try {
        const data = await import(`../data/quran_data/word_eerab/${surahNum}_${ayahNum}.json`);
        return data.default;
    } catch {
        return null;
    }
};

const stripHtml = (value = '') => {
    return value
        .replace(/<br\s*\/?\s*>/gi, '\n')
        .replace(/<[^>]*>/g, '')
        .replace(/\s+/g, ' ')
        .trim();
};

const normalizeHadiths = (items, collectionLabel) => {
    return items.map((item) => ({
        text: stripHtml(item.hadithText || item.text || ''),
        narrator: item.babName || item.narrator || '—',
        grade: item.grade1 || item.grade || 'صحيح',
        collection: collectionLabel,
        bookNumber: item.bookNumber || item.bookID || item.book_number,
        hadithNumber: item.hadithNumber || item.ourHadithNumber || item.hadith_number
    }));
};

export const loadBukhariBook = async (bookNumber) => {
    try {
        const data = await import(`../data/hadiths/bukhari_books/${bookNumber}.json`);
        return normalizeHadiths(data.default, 'صحيح البخاري');
    } catch {
        return [];
    }
};

export const loadMuslimBook = async (bookNumber) => {
    try {
        const data = await import(`../data/hadiths/muslim_books/${bookNumber}.json`);
        return normalizeHadiths(data.default, 'صحيح مسلم');
    } catch {
        return [];
    }
};

export const loadTafseer = async (type) => {
    try {
        const data = await import(`../data/tafseer/${type}.json`);
        const raw = data.default;
        if (Array.isArray(raw)) {
            return raw.reduce((acc, entry) => {
                const surahNumber = entry.sura || entry.sura_number;
                const ayahNumber = entry.aya || entry.aya_number;
                if (!surahNumber || !ayahNumber) return acc;
                if (!acc[surahNumber]) {
                    acc[surahNumber] = { verses: {} };
                }
                acc[surahNumber].verses[ayahNumber] = stripHtml(entry.text || '');
                return acc;
            }, {});
        }
        return raw || {};
    } catch {
        return {};
    }
};

export const loadColloquialTafseer = async (surahNumber) => {
    try {
        const data = await import(`../data/tafseer/colloquial/${surahNumber}.js`);
        return data.default;
    } catch {
        return null;
    }
};