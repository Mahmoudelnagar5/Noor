// Quran.com API v4 Service Layer
// Base URL: https://api.quran.com/api/v4

const QURAN_API_BASE = 'https://api.quran.com/api/v4';

// Reciter ID Mapping - Based on Quran.com API v4 chapter_recitations
export const RECITERS = {
    ABDUL_BASIT_MUJAWWAD: {
        id: 1,
        name: 'عبد الباسط عبد الصمد',
        nameEn: 'Abdul Basit Abdul Samad',
        style: 'mujawwad',
        styleAr: 'مجود'
    },
    ABDUL_BASIT_MURATTAL: {
        id: 2,
        name: 'عبد الباسط عبد الصمد',
        nameEn: 'Abdul Basit Abdul Samad',
        style: 'murattal',
        styleAr: 'مرتل'
    },
    SUDAIS: {
        id: 3,
        name: 'عبد الرحمن السديس',
        nameEn: 'Abdurrahmaan As-Sudais',
        style: 'murattal',
        styleAr: 'مرتل'
    },
    ALAFAASY: {
        id: 7,
        name: 'مشاري العفاسي',
        nameEn: 'Mishary Alafasy',
        style: 'murattal',
        styleAr: 'مرتل'
    },
    MINSHAWI_MUJAWWAD: {
        id: 8,
        name: 'محمد صديق المنشاوي',
        nameEn: 'Muhammad Siddiq Al-Minshawi',
        style: 'mujawwad',
        styleAr: 'مجود'
    },
    MINSHAWI_MURATTAL: {
        id: 9,
        name: 'محمد صديق المنشاوي',
        nameEn: 'Muhammad Siddiq Al-Minshawi',
        style: 'murattal',
        styleAr: 'مرتل'
    },
};

// Tafseer ID Mapping - Based on tafseer.com API
export const TAFSEERS = {
    MUYASSAR: {
        id: 1,
        name: 'التفسير الميسر',
        language: 'ar',
        author: 'نخبة من العلماء',
        book_name: 'التفسير الميسر'
    },
    SAADI: {
        id: 3,
        name: 'تفسير السعدي',
        language: 'ar',
        author: 'عبد الرحمن بن ناصر بن عبد الله السعدي التميمي مفسر',
        book_name: 'تيسير الكريم الرحمن في تفسير كلام المنان'
    },
    IBN_KATHIR: {
        id: 4,
        name: 'تفسير ابن كثير',
        language: 'ar',
        author: 'عماد الدين أبي الفداء إسماعيل بن كثير القرشي',
        book_name: 'تفسير القرآن العظيم'
    },
    QURTUBI: {
        id: 7,
        name: 'تفسير القرطبي',
        language: 'ar',
        author: 'أبو عبد الله محمد بن أحمد الأنصاري القرطبي',
        book_name: 'الجامع لأحكام القرآن'
    },
};

// Helper function for API requests
const apiRequest = async (endpoint) => {
    try {
        const response = await fetch(`${QURAN_API_BASE}${endpoint}`);
        if (!response.ok) {
            throw new Error(`API Error: ${response.status}`);
        }
        return await response.json();
    } catch (error) {
        console.error('API Request Failed:', error);
        throw error;
    }
};

// Get all available reciters
export const getReciters = async () => {
    const data = await apiRequest('/resources/recitations');
    return data.recitations || [];
};

// Get audio file for a specific surah from a reciter
export const getChapterAudio = async (reciterId, chapterNumber) => {
    const data = await apiRequest(`/chapter_recitations/${reciterId}/${chapterNumber}`);
    return data.audio_file || null;
};

// Get verse-by-verse audio URLs
export const getVersesByChapter = async (chapterNumber, reciterId = 7) => {
    const data = await apiRequest(
        `/verses/by_chapter/${chapterNumber}?fields=audio_url&recitation=${reciterId}`
    );
    return data.verses || [];
};

// Get a single ayah with text and metadata
export const getAyah = async (verseKey, options = {}) => {
    const params = new URLSearchParams({
        fields: 'text_uthmani,text_indopak,text_simple,juz_number,hizb_number,rub_el_hizb_number,page_number,verse_key,revelation_type',
        words: 'true',
        ...options
    });
    const data = await apiRequest(`/verses/by_key/${verseKey}?${params}`);
    return data.verse || null;
};

// Quran-Tafseer.com API Base URL
const TAFSEER_API_BASE = 'http://api.quran-tafseer.com';

// Get tafseer for a specific ayah from quran-tafseer.com
// Endpoint pattern: api.quran-tafseer.com/tafseer/{tafseer_id}/{sura_number}/{ayah_number}
export const getTafseerFromTafseerCom = async (tafseerId, surahNumber, ayahNumber) => {
    try {
        const response = await fetch(`${TAFSEER_API_BASE}/tafseer/${tafseerId}/${surahNumber}/${ayahNumber}`);
        if (!response.ok) {
            throw new Error(`Tafseer API Error: ${response.status}`);
        }
        const data = await response.json();
        return {
            tafseer_id: data.tafseer_id || tafseerId,
            tafseer_name: data.tafseer_name || Object.values(TAFSEERS).find(t => t.id === tafseerId)?.name || '',
            ayah_url: data.ayah_url || `/quran/${surahNumber}/${ayahNumber}`,
            ayah_number: data.ayah_number || ayahNumber,
            text: data.text || ''
        };
    } catch (error) {
        console.error('Tafseer.com API Request Failed:', error);
        // Fallback to Quran.com API
        return getTafseer(tafseerId, `${surahNumber}:${ayahNumber}`);
    }
};

// Get tafseer for a specific ayah (from Quran.com API)
export const getTafseer = async (tafseerId, verseKey) => {
    const data = await apiRequest(`/tafsirs/${tafseerId}/${verseKey}`);
    return data.tafsir || null;
};

// Get all available tafseers
export const getTafseers = async (language = 'ar') => {
    const data = await apiRequest(`/resources/tafsirs?language=${language}`);
    return data.tafsirs || [];
};

// Get translation for an ayah
export const getTranslation = async (verseKey, translationId = 131) => {
    const data = await apiRequest(`/translations/${translationId}/${verseKey}`);
    return data.translation || null;
};

// Get all ayahs in a surah with optional audio and tafseer
export const getSurahAyahs = async (chapterNumber, options = {}) => {
    const { reciterId = 7, tafseerId = null, translationId = null } = options;

    // Get basic ayah data
    const versesData = await apiRequest(
        `/verses/by_chapter/${chapterNumber}?fields=text_uthmani,text_indopak,text_simple,verse_key,juz_number,hizb_number,rub_el_hizb_number,page_number,revelation_type&words=true&per_page=300&page=1`
    );

    const ayahs = versesData.verses || [];

    // If tafseer is requested, fetch it for each ayah
    if (tafseerId) {
        for (let i = 0; i < ayahs.length; i++) {
            try {
                const tafseerData = await getTafseer(tafseerId, ayahs[i].verse_key);
                ayahs[i].tafseer = tafseerData;
            } catch (e) {
                ayahs[i].tafseer = null;
            }
        }
    }

    return ayahs;
};

// Get chapter (surah) info
export const getChapterInfo = async (chapterNumber) => {
    const data = await apiRequest(`/chapters/${chapterNumber}`);
    return data.chapter || null;
};

// Get all chapters list
export const getChapters = async (language = 'ar') => {
    const data = await apiRequest(`/chapters?language=${language}`);
    return data.chapters || [];
};

// Build complete ayah data object
export const buildCompleteAyahData = async (verseKey, options = {}) => {
    const {
        reciterId = 7,
        tafseerId = 1,
        translationId = null,
        surahNumber = null,
        ayahNumber = null
    } = options;

    // Parse verse key if needed
    let chapterNum, ayahNum;
    if (verseKey.includes(':')) {
        [chapterNum, ayahNum] = verseKey.split(':').map(Number);
    } else {
        chapterNum = surahNumber;
        ayahNum = ayahNumber;
    }

    try {
        // Fetch ayah data
        const ayahData = await getAyah(verseKey);

        // Fetch audio
        const audioData = await getChapterAudio(reciterId, chapterNum);

        // Fetch tafseer
        const tafseerData = tafseerId ? await getTafseer(tafseerId, verseKey) : null;

        // Fetch translation if requested
        const translationData = translationId ? await getTranslation(verseKey, translationId) : null;

        // Get chapter info for navigation
        const chapterInfo = await getChapterInfo(chapterNum);

        // Build unified response
        const completeData = {
            id: ayahData?.id || 0,
            verse_number: ayahNum,
            verse_key: verseKey,
            juz_number: ayahData?.juz_number || 1,
            hizb_number: ayahData?.hizb_number || 1,
            rub_el_hizb_number: ayahData?.rub_el_hizb_number || 1,

            text_uthmani: ayahData?.text_uthmani || '',
            text_indopak: ayahData?.text_indopak || '',
            text_simple: ayahData?.text_simple || '',

            translation: translationData ? {
                language_code: 'en',
                text: translationData.text || '',
                resource_name: translationData.resource_name || ''
            } : undefined,

            audio: {
                reciter_id: reciterId,
                reciter_name: Object.values(RECITERS).find(r => r.id === reciterId)?.name || 'Unknown',
                reciter_style: Object.values(RECITERS).find(r => r.id === reciterId)?.style || 'murattal',
                audio_url: audioData?.audio_url || '',
                format: 'mp3',
                file_size: audioData?.file_size || 0
            },

            tafseer: tafseerData ? {
                tafseer_id: tafseerId,
                tafseer_name: Object.values(TAFSEERS).find(t => t.id === tafseerId)?.name || '',
                author_name: Object.values(TAFSEERS).find(t => t.id === tafseerId)?.author || '',
                ayah_number: ayahNum,
                verse_key: verseKey,
                text: tafseerData.text || '',
                language: 'ar'
            } : undefined,

            navigation: {
                ayah_url: `/quran/${chapterNum}/${ayahNum}`,
                surah_number: chapterNum,
                surah_name_arabic: chapterInfo?.name_arabic || '',
                surah_name_english: chapterInfo?.name_simple || '',
                total_verses_in_surah: chapterInfo?.verses_count || 0,
                previous_ayah: ayahNum > 1 ? {
                    verse_key: `${chapterNum}:${ayahNum - 1}`,
                    url: `/quran/${chapterNum}/${ayahNum - 1}`
                } : null,
                next_ayah: ayahNum < (chapterInfo?.verses_count || 0) ? {
                    verse_key: `${chapterNum}:${ayahNum + 1}`,
                    url: `/quran/${chapterNum}/${ayahNum + 1}`
                } : null
            },

            revelation_type: ayahData?.revelation_type || 'meccan',
            page_number: ayahData?.page_number || 1,
            words: ayahData?.words || []
        };

        return completeData;
    } catch (error) {
        console.error('Error building complete ayah data:', error);
        throw error;
    }
};

export default {
    getReciters,
    getChapterAudio,
    getVersesByChapter,
    getAyah,
    getTafseer,
    getTafseerFromTafseerCom,
    getTafseers,
    getTranslation,
    getSurahAyahs,
    getChapterInfo,
    getChapters,
    buildCompleteAyahData,
    RECITERS,
    TAFSEERS
};
