# Quran Audio & Tafseer API Integration Plan

## Overview
This document outlines the API integration strategy for Quran recitation audio and Tafseer (exegesis) functionality in the Nour application.

---

## 1. Audio Recitation API Integration

### 1.1 Base Endpoints

#### Primary API: Quran.com API v4
```
Base URL: https://api.quran.com/api/v4
```

#### Chapter Recitations Endpoint
```
GET /chapter_recitations/{reciter_id}/{chapter_number}
```

**Purpose**: Get audio file information for a specific surah (chapter) from a specific reciter.

**Example Request**:
```
GET https://api.quran.com/api/v4/chapter_recitations/7/1
```

**Response Structure**:
```json
{
  "audio_file": {
    "id": 10734,
    "chapter_id": 1,
    "file_size": 1595520,
    "format": "mp3",
    "audio_url": "https://download.quranicaudio.com/qdc/abdul_baset/mujawwad/1.mp3"
  }
}
```

### 1.2 Reciter ID Mapping

Based on the provided audio samples, here is the validated reciter mapping:

| Reciter Name | Style | Reciter ID | Audio Source Pattern |
|-------------|-------|------------|---------------------|
| Abdul Basit | Mujawwad | 7 | `https://download.quranicaudio.com/qdc/abdul_baset/mujawwad/{surah}.mp3` |
| Abdul Basit | Murattal | 6 | `https://download.quranicaudio.com/qdc/abdul_baset/murattal/{surah}.mp3` |
| Abdurrahman As-Sudais | Murattal | 3 | `https://download.quranicaudio.com/qdc/abdurrahmaan_as_sudais/murattal/{surah}.mp3` |
| Mishary Rashid Alafasy | Murattal | 1 | `https://download.quranicaudio.com/qdc/alafasy/{surah}.mp3` |
| Mahmoud Khalil Al-Husary | Murattal | 4 | `https://download.quranicaudio.com/qdc/husary/{surah}.mp3` |
| Saad Al-Ghamdi | Murattal | 5 | `https://download.quranicaudio.com/qdc/gamadi/{surah}.mp3` |

### 1.3 Complete Reciters List API

To get all available reciters:
```
GET https://api.quran.com/api/v4/resources/recitations
```

**Response**:
```json
{
  "recitations": [
    {
      "id": 7,
      "reciter_name": "Abdul Basit",
      "style": "Mujawwad",
      "translated_name": {
        "name": "عبد الباسط عبد الصمد",
        "language_name": "arabic"
      }
    },
    {
      "id": 6,
      "reciter_name": "Abdul Basit",
      "style": "Murattal",
      "translated_name": {
        "name": "عبد الباسط عبد الصمد",
        "language_name": "arabic"
      }
    }
  ]
}
```

### 1.4 Verse-by-Verse Audio (Alternative)

For individual ayah audio playback:
```
GET https://api.quran.com/api/v4/verses/by_chapter/{chapter_number}?fields=audio_url&recitation={reciter_id}
```

---

## 2. Tafseer API Integration

### 2.1 Available Tafseer Resources

| ID | Name | Author | Language |
|----|------|--------|----------|
| 1 | التفسير الميسر | نخبة من العلماء | Arabic |
| 3 | تفسير السعدي | عبد الرحمن بن ناصر السعدي | Arabic |
| 4 | تفسير ابن كثير | إسماعيل بن كثير | Arabic |
| 7 | تفسير القرطبي | محمد بن أحمد القرطبي | Arabic |

### 2.2 Tafseer Endpoint Pattern

#### Primary Pattern (Quran.com API)
```
GET https://api.quran.com/api/v4/tafsirs/{tafseer_id}/{verse_key}
```

**Verse Key Format**: `{chapter_number}:{verse_number}` (e.g., `1:1`, `2:255`)

**Example Request**:
```
GET https://api.quran.com/api/v4/tafsirs/1/1:1
```

**Response Structure**:
```json
{
  "tafsir": {
    "id": 1,
    "verse_id": 1,
    "verse_key": "1:1",
    "text": "سورة الفاتحة سميت هذه السورة بالفاتحة؛ لأنه يفتتح بها القرآن العظيم...",
    "resource_name": "التفسير الميسر",
    "resource_id": 1,
    "language_name": "arabic"
  }
}
```

### 2.3 Get All Available Tafseers
```
GET https://api.quran.com/api/v4/resources/tafsirs?language=ar
```

**Response**:
```json
{
  "tafsirs": [
    {
      "id": 1,
      "name": "تفسير الميسر",
      "author_name": "نخبة من العلماء",
      "slug": "tafseer-al-muyassar",
      "language_name": "arabic",
      "translated_name": {
        "name": "Al-Tafsir Al-Muyassar",
        "language_name": "english"
      }
    },
    {
      "id": 3,
      "name": "تفسير السعدي",
      "author_name": "عبد الرحمن بن ناصر السعدي",
      "slug": "tafseer-as-saadi",
      "language_name": "arabic"
    },
    {
      "id": 4,
      "name": "تفسير ابن كثير",
      "author_name": "إسماعيل بن كثير",
      "slug": "tafseer-ibn-katheer",
      "language_name": "arabic"
    },
    {
      "id": 7,
      "name": "تفسير القرطبي",
      "author_name": "محمد بن أحمد القرطبي",
      "slug": "tafseer-al-qurtubi",
      "language_name": "arabic"
    }
  ]
}
```

### 2.4 Batch Tafseer Request (Multiple Ayahs)
```
GET https://api.quran.com/api/v4/tafsirs/{tafseer_id}?chapter_number={chapter}&verse_from={from}&verse_to={to}
```

---

## 3. Unified JSON Response Schema

### 3.1 Complete Ayah Data Object

```typescript
interface AyahCompleteData {
  // === Basic Ayah Info ===
  id: number;                    // Global ayah ID
  verse_number: number;          // Ayah number within surah
  verse_key: string;             // Format: "chapter:verse" (e.g., "1:1")
  juz_number: number;            // Juz containing this ayah
  hizb_number: number;           // Hizb containing this ayah
  rub_el_hizb_number: number;    // Rub el Hizb number
  
  // === Arabic Text ===
  text_uthmani: string;          // Uthmani script
  text_indopak: string;          // Indo-Pak script
  text_simple: string;           // Simple text without diacritics
  
  // === Translation (Optional) ===
  translation?: {
    language_code: string;       // e.g., "en", "ur", "fr"
    text: string;                // Translated text
    resource_name: string;       // Translation source name
  };
  
  // === Audio Data ===
  audio: {
    reciter_id: number;          // Selected reciter ID
    reciter_name: string;        // Reciter display name
    reciter_style: 'murattal' | 'mujawwad';
    audio_url: string;           // Direct MP3 URL
    duration?: number;           // Duration in seconds
    format: 'mp3';
    file_size?: number;          // File size in bytes
  };
  
  // === Tafseer Data ===
  tafseer: {
    tafseer_id: number;          // Selected tafseer ID (1, 3, 4, 7)
    tafseer_name: string;        // Tafseer display name
    author_name: string;         // Author name
    ayah_number: number;         // Ayah number
    verse_key: string;           // Format: "chapter:verse"
    text: string;                // Full tafseer explanation text
    language: 'ar';
  };
  
  // === Navigation/Context ===
  navigation: {
    ayah_url: string;            // App route: "/quran/{chapter}/{verse}"
    surah_number: number;        // Current surah number
    surah_name_arabic: string;   // Arabic surah name
    surah_name_english: string;  // English surah name
    total_verses_in_surah: number;
    previous_ayah?: {
      verse_key: string;
      url: string;
    };
    next_ayah?: {
      verse_key: string;
      url: string;
    };
  };
  
  // === Metadata ===
  revelation_type: 'meccan' | 'medinan';
  page_number: number;           // Mushaf page number
  words?: WordData[];            // Word-by-word breakdown (optional)
}

// Word-by-word data structure
interface WordData {
  position: number;
  text_uthmani: string;
  translation: string;
  transliteration: string;
  char_type: 'word' | 'end' | 'pause';
  audio_url?: string;            // Individual word audio
}
```

### 3.2 Example Complete Response

```json
{
  "id": 1,
  "verse_number": 1,
  "verse_key": "1:1",
  "juz_number": 1,
  "hizb_number": 1,
  "rub_el_hizb_number": 1,
  
  "text_uthmani": "بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ",
  "text_indopak": "بِسۡمِ اللّٰہِ الرَّحۡمٰنِ الرَّحِیۡمِ",
  "text_simple": "بسم الله الرحمن الرحيم",
  
  "translation": {
    "language_code": "en",
    "text": "In the name of Allah, the Entirely Merciful, the Especially Merciful.",
    "resource_name": "Sahih International"
  },
  
  "audio": {
    "reciter_id": 7,
    "reciter_name": "Abdul Basit",
    "reciter_style": "mujawwad",
    "audio_url": "https://download.quranicaudio.com/qdc/abdul_baset/mujawwad/1.mp3",
    "duration": 8,
    "format": "mp3",
    "file_size": 1595520
  },
  
  "tafseer": {
    "tafseer_id": 1,
    "tafseer_name": "التفسير الميسر",
    "author_name": "نخبة من العلماء",
    "ayah_number": 1,
    "verse_key": "1:1",
    "text": "سورة الفاتحة سميت هذه السورة بالفاتحة؛ لأنه يفتتح بها القرآن العظيم، وتسمى المثاني؛ لأنها تقرأ في كل ركعة، ولها أسماء أخر. أبتدئ قراءة القرآن باسم الله مستعينا به، (اللهِ) علم على الرب -تبارك وتعالى- المعبود بحق دون سواه، وهو أخص أسماء الله تعالى، ولا يسمى به غيره سبحانه. (الرَّحْمَنِ) ذي الرحمة العامة الذي وسعت رحمته جميع الخلق، (الرَّحِيمِ) بالمؤمنين، وهما اسمان من أسمائه تعالى، يتضمنان إثبات صفة الرحمة لله تعالى كما يليق بجلاله.",
    "language": "ar"
  },
  
  "navigation": {
    "ayah_url": "/quran/1/1",
    "surah_number": 1,
    "surah_name_arabic": "الفاتحة",
    "surah_name_english": "Al-Fatiha",
    "total_verses_in_surah": 7,
    "previous_ayah": null,
    "next_ayah": {
      "verse_key": "1:2",
      "url": "/quran/1/2"
    }
  },
  
  "revelation_type": "meccan",
  "page_number": 1,
  
  "words": [
    {
      "position": 1,
      "text_uthmani": "بِسْمِ",
      "translation": "In (the) name",
      "transliteration": "bis'mi",
      "char_type": "word"
    },
    {
      "position": 2,
      "text_uthmani": "ٱللَّهِ",
      "translation": "(of) Allah",
      "transliteration": "l-lahi",
      "char_type": "word"
    },
    {
      "position": 3,
      "text_uthmani": "ٱلرَّحْمَـٰنِ",
      "translation": "the Most Gracious",
      "transliteration": "l-raḥmāni",
      "char_type": "word"
    },
    {
      "position": 4,
      "text_uthmani": "ٱلرَّحِيمِ",
      "translation": "the Most Merciful",
      "transliteration": "l-raḥīmi",
      "char_type": "end"
    }
  ]
}
```

---

## 4. UI/UX Data Structure for Frontend

### 4.1 Screen State Management

```typescript
interface QuranReaderState {
  // === Current Selection ===
  currentSurah: number;
  currentAyah: number;
  currentJuz?: number;
  
  // === User Preferences ===
  selectedReciter: {
    id: number;
    name: string;
    style: 'murattal' | 'mujawwad';
  };
  selectedTafseer: {
    id: number;
    name: string;
    author: string;
  };
  selectedTranslation?: {
    id: number;
    language: string;
    name: string;
  };
  
  // === Display Settings ===
  fontSize: 'small' | 'medium' | 'large' | 'xlarge';
  showTafseer: boolean;
  showTranslation: boolean;
  showWordByWord: boolean;
  arabicFont: 'uthmani' | 'indopak' | 'simple';
  
  // === Playback State ===
  isPlaying: boolean;
  currentAudioTime: number;
  audioDuration: number;
  isBuffering: boolean;
  repeatMode: 'none' | 'ayah' | 'surah';
  
  // === Loaded Data ===
  currentAyahData: AyahCompleteData | null;
  surahAyahs: AyahCompleteData[];  // Cached ayahs for current surah
  bookmarks: Bookmark[];
  
  // === Loading States ===
  isLoadingAyah: boolean;
  isLoadingTafseer: boolean;
  isLoadingAudio: boolean;
  error: string | null;
}

interface Bookmark {
  id: string;
  verse_key: string;
  surah_number: number;
  ayah_number: number;
  note?: string;
  created_at: string;
}
```

### 4.2 Component Data Flow

```
┌─────────────────────────────────────────────────────────────┐
│                      QuranReaderPage                        │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │                   Header Bar                            │ │
│  │  [← Back]  [Surah Selector ▼]  [Settings ⚙️]           │ │
│  └─────────────────────────────────────────────────────────┘ │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │                 Ayah Display Area                       │ │
│  │  ┌─────────────────────────────────────────────────────┐ │ │
│  │  │         Arabic Text (Large, Centered)               │ │ │
│  │  │   بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ            │ │ │
│  │  └─────────────────────────────────────────────────────┘ │ │
│  │  ┌─────────────────────────────────────────────────────┐ │ │
│  │  │         Translation (Toggleable)                    │ │ │
│  │  │  In the name of Allah...                            │ │ │
│  │  └─────────────────────────────────────────────────────┘ │ │
│  │  ┌─────────────────────────────────────────────────────┐ │ │
│  │  │         Word-by-Word (Expandable)                   │ │ │
│  │  │  [بِسْمِ] [ٱللَّهِ] [ٱلرَّحْمَـٰنِ] [ٱلرَّحِيمِ]     │ │ │
│  │  └─────────────────────────────────────────────────────┘ │ │
│  └─────────────────────────────────────────────────────────┘ │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │              Tafseer Panel (Collapsible)                │ │
│  │  ┌─────────────────────────────────────────────────────┐ │ │
│  │  │  📖 التفسير الميسر                                   │ │ │
│  │  │  سورة الفاتحة سميت هذه السورة بالفاتحة...           │ │ │
│  │  └─────────────────────────────────────────────────────┘ │ │
│  │  [Change Tafseer ▼]                                      │ │
│  └─────────────────────────────────────────────────────────┘ │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │              Audio Controls                             │ │ │
│  │  [⏮️ Prev]  [▶️ Play]  [⏭️ Next]  [🔁 Repeat]          │ │ │
│  │  ▬▬▬▬▬▬●━━━━━━━━━━━━━  0:03 / 0:08                     │ │ │
│  │  [🎤 Abdul Basit ▼]                                     │ │ │
│  └─────────────────────────────────────────────────────────┘ │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │              Navigation Footer                          │ │ │
│  │  [◀️ Previous Ayah]           [Next Ayah ▶️]            │ │ │
│  └─────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
```

### 4.3 API Service Layer

```typescript
// services/quranApi.ts

const QURAN_API_BASE = 'https://api.quran.com/api/v4';

export const QuranApi = {
  // Get all reciters
  getReciters: async (): Promise<Reciter[]> => {
    const response = await fetch(`${QURAN_API_BASE}/resources/recitations`);
    return response.json();
  },
  
  // Get audio file for a surah from specific reciter
  getChapterAudio: async (reciterId: number, chapterNumber: number): Promise<AudioFile> => {
    const response = await fetch(
      `${QURAN_API_BASE}/chapter_recitations/${reciterId}/${chapterNumber}`
    );
    return response.json();
  },
  
  // Get ayah with text, translation
  getAyah: async (verseKey: string, options?: {
    translation?: number;
    fields?: string;
  }): Promise<AyahData> => {
    const params = new URLSearchParams({
      fields: 'text_uthmani,text_indopak,juz_number,hizb_number,rub_el_hizb_number,page_number',
      ...options
    });
    const response = await fetch(
      `${QURAN_API_BASE}/verses/by_key/${verseKey}?${params}`
    );
    return response.json();
  },
  
  // Get tafseer for an ayah
  getTafseer: async (tafseerId: number, verseKey: string): Promise<TafseerData> => {
    const response = await fetch(
      `${QURAN_API_BASE}/tafsirs/${tafseerId}/${verseKey}`
    );
    return response.json();
  },
  
  // Get all ayahs in a surah
  getSurahAyahs: async (chapterNumber: number, options?: {
    reciter?: number;
    tafseer?: number;
    translation?: number;
  }): Promise<AyahCompleteData[]> => {
    // Implementation combines multiple API calls
  },
  
  // Get available tafseers
  getTafseers: async (language = 'ar'): Promise<TafseerResource[]> => {
    const response = await fetch(
      `${QURAN_API_BASE}/resources/tafsirs?language=${language}`
    );
    return response.json();
  }
};
```

---

## 5. Implementation Recommendations

### 5.1 Caching Strategy
- Cache reciter list (rarely changes)
- Cache tafseer resources (rarely changes)
- Cache loaded surahs with their ayahs
- Use localStorage for user preferences (selected reciter, tafseer, font size)

### 5.2 Error Handling
- Handle network failures gracefully
- Provide offline fallback for cached content
- Show meaningful error messages in Arabic

### 5.3 Performance Optimization
- Lazy load tafseer content (fetch on demand)
- Preload next ayah audio during current playback
- Use virtual scrolling for long surahs
- Compress images if any

### 5.4 Accessibility
- Support screen readers
- Provide high contrast mode
- Ensure sufficient color contrast
- Support keyboard navigation

---

## 6. Sample Implementation Code

### 6.1 Custom Hook for Ayah Data

```typescript
// hooks/useAyahData.ts
import { useState, useEffect, useCallback } from 'react';
import { QuranApi } from '../services/quranApi';
import useAppStore from '../store/useAppStore';

export const useAyahData = (surah: number, ayah: number) => {
  const { selectedReciter, selectedTafseer } = useAppStore();
  const [data, setData] = useState<AyahCompleteData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      
      const verseKey = `${surah}:${ayah}`;
      
      // Fetch ayah text
      const ayahData = await QuranApi.getAyah(verseKey);
      
      // Fetch audio
      const audioData = await QuranApi.getChapterAudio(selectedReciter.id, surah);
      
      // Fetch tafseer
      const tafseerData = await QuranApi.getTafseer(selectedTafseer.id, verseKey);
      
      // Combine data
      const combined: AyahCompleteData = {
        ...ayahData.verse,
        audio: {
          reciter_id: selectedReciter.id,
          reciter_name: selectedReciter.name,
          reciter_style: selectedReciter.style,
          audio_url: audioData.audio_file?.audio_url || '',
          format: 'mp3'
        },
        tafseer: {
          tafseer_id: selectedTafseer.id,
          tafseer_name: selectedTafseer.name,
          author_name: selectedTafseer.author,
          ayah_number: ayah,
          verse_key: verseKey,
          text: tafseerData.tafsir?.text || '',
          language: 'ar'
        },
        navigation: {
          ayah_url: `/quran/${surah}/${ayah}`,
          surah_number: surah,
          surah_name_arabic: ayahData.verse.chapter?.name_arabic || '',
          surah_name_english: ayahData.verse.chapter?.name_simple || '',
          total_verses_in_surah: ayahData.verse.chapter?.verses_count || 0,
          previous_ayah: ayah > 1 ? {
            verse_key: `${surah}:${ayah - 1}`,
            url: `/quran/${surah}/${ayah - 1}`
          } : undefined,
          next_ayah: ayah < (ayahData.verse.chapter?.verses_count || 0) ? {
            verse_key: `${surah}:${ayah + 1}`,
            url: `/quran/${surah}/${ayah + 1}`
          } : undefined
        }
      };
      
      setData(combined);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load ayah data');
    } finally {
      setLoading(false);
    }
  }, [surah, ayah, selectedReciter, selectedTafseer]);
  
  useEffect(() => {
    fetchData();
  }, [fetchData]);
  
  return { data, loading, error, refetch: fetchData };
};
```

---

## 7. Environment Variables

Create `.env` file in the project root:

```env
# Quran.com API
VITE_QURAN_API_BASE=https://api.quran.com/api/v4

# Default Reciter ID (Abdul Basit Mujawwad)
VITE_DEFAULT_RECITER_ID=7

# Default Tafseer ID (Al-Muyassar)
VITE_DEFAULT_TAFSEER_ID=1

# Audio CDN Base
VITE_AUDIO_CDN_BASE=https://download.quranicaudio.com/qdc
```

---

## 8. Testing Checklist

- [ ] Verify all reciter IDs return valid audio URLs
- [ ] Test tafseer loading for all 4 tafseers
- [ ] Verify navigation between ayahs works correctly
- [ ] Test audio playback across different reciters
- [ ] Verify caching works correctly
- [ ] Test error handling for network failures
- [ ] Verify RTL layout renders correctly
- [ ] Test theme switching (light/dark)
- [ ] Verify responsive design on mobile devices

---

*Last Updated: April 30, 2026*