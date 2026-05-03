# 🌙 Claude Code Prompt — Build "Noor" Full Islamic Website

## Project Overview
Build a complete Islamic web application called **"Noor" (نور)** using React. The app uses local JSON data files already provided. No backend needed — everything runs client-side with localStorage for user data.

---

## Tech Stack
```
Framework:     React 18 + Vite
Routing:       React Router v6
Styling:       Tailwind CSS v3
State:         Zustand
Icons:         Lucide React
Fonts:         Google Fonts (Cairo, Amiri Quran)
Audio:         HTML5 Audio API
Geolocation:   Browser Geolocation API
Storage:       localStorage (user progress, bookmarks, settings)
Build:         Vite
```

---

## Project Folder Structure

```
noor/
├── public/
│   └── fonts/
├── src/
│   ├── data/                          ← LOCAL DATA FILES (already exist)
│   │   ├── quran/
│   │   │   ├── quran.json             ← Full Quran text
│   │   │   ├── quran_hafs.json        ← Hafs recitation text
│   │   │   ├── surahs_name.json       ← Surah names + metadata
│   │   │   └── juz.json               ← Juz boundaries
│   │   ├── quran_data/
│   │   │   ├── word_tasreef/          ← Word morphology files
│   │   │   ├── word_eerab/            ← Word i'rab (grammar) files
│   │   │   └── tajweed_aya/           ← Tajweed-colored aya files
│   │   └── hadiths/
│   │       ├── bukhari_books/         ← Bukhari hadith JSON files
│   │       └── muslim_books/          ← Muslim hadith JSON files
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Sidebar.jsx
│   │   │   ├── BottomNav.jsx
│   │   │   ├── Header.jsx
│   │   │   └── Layout.jsx
│   │   ├── ui/
│   │   │   ├── Card.jsx
│   │   │   ├── Button.jsx
│   │   │   ├── ProgressCircle.jsx
│   │   │   ├── Badge.jsx
│   │   │   ├── Skeleton.jsx
│   │   │   └── Modal.jsx
│   │   ├── quran/
│   │   │   ├── AyahDisplay.jsx        ← Renders ayah with tajweed colors
│   │   │   ├── QuranPlayer.jsx        ← Audio player
│   │   │   ├── ReciterSelector.jsx
│   │   │   ├── SurahCard.jsx
│   │   │   └── WordTooltip.jsx        ← Shows tasreef/eerab on hover
│   │   ├── hadith/
│   │   │   ├── HadithCard.jsx
│   │   │   └── HadithSearch.jsx
│   │   ├── azkar/
│   │   │   ├── ZikrCard.jsx
│   │   │   └── ZikrCounter.jsx
│   │   ├── prayer/
│   │   │   ├── PrayerTimesCard.jsx
│   │   │   ├── PrayerTracker.jsx
│   │   │   └── PrayerCountdown.jsx
│   │   └── qibla/
│   │       └── QiblaCompass.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Quran.jsx
│   │   ├── SurahPage.jsx
│   │   ├── Hadith.jsx
│   │   ├── Azkar.jsx
│   │   ├── AzkarCategory.jsx
│   │   ├── Tafseer.jsx
│   │   ├── TafseerSurah.jsx
│   │   ├── PrayerTimes.jsx
│   │   ├── PrayerTracker.jsx
│   │   ├── Qibla.jsx
│   │   └── Notifications.jsx
│   ├── store/
│   │   ├── useAppStore.js             ← Theme, language, location
│   │   ├── useQuranStore.js           ← Reading progress, bookmarks
│   │   ├── useAzkarStore.js           ← Daily azkar progress
│   │   ├── usePrayerStore.js          ← Prayer tracking
│   │   └── useHadithStore.js          ← Bookmarked hadiths
│   ├── hooks/
│   │   ├── usePrayerTimes.js          ← Fetch from Aladhan API
│   │   ├── useGeolocation.js
│   │   ├── useQibla.js
│   │   ├── useDailyQuote.js           ← Daily hadith/ayah logic
│   │   └── useAudioPlayer.js
│   ├── utils/
│   │   ├── prayerCalculations.js
│   │   ├── hijriDate.js
│   │   ├── qiblaCalculation.js
│   │   ├── dataLoader.js              ← Lazy load JSON files
│   │   └── formatters.js
│   ├── styles/
│   │   └── globals.css                ← CSS variables + base styles
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── tailwind.config.js
├── vite.config.js
└── package.json
```

---

## Design System — MUST FOLLOW EXACTLY

### CSS Variables (globals.css)
```css
:root {
  --color-primary: #1A5C3A;
  --color-primary-light: #2E7D52;
  --color-primary-hover: #154d30;
  --color-accent: #C9A84C;
  --color-accent-light: #E8C96B;
  --color-bg: #F9F5EE;
  --color-bg-secondary: #F0EBE1;
  --color-card: #FFFFFF;
  --color-card-hover: #F7F3EC;
  --color-text: #1C1C1C;
  --color-text-muted: #6B7C6F;
  --color-border: #E2DDD4;
  --color-success: #2E7D52;
  --color-shadow: rgba(26, 92, 58, 0.1);
  --font-quran: 'Amiri Quran', serif;
  --font-ui: 'Cairo', sans-serif;
  --radius-card: 16px;
  --radius-btn: 12px;
  --transition: 0.2s ease;
}

[data-theme="dark"] {
  --color-bg: #0F1F17;
  --color-bg-secondary: #152a1e;
  --color-card: #1A2E22;
  --color-card-hover: #1f3828;
  --color-text: #E8F5E9;
  --color-text-muted: #8aab94;
  --color-border: #2E4A38;
  --color-shadow: rgba(0, 0, 0, 0.3);
}

/* Base */
body {
  font-family: var(--font-ui);
  background: var(--color-bg);
  color: var(--color-text);
  direction: rtl;
  transition: background var(--transition), color var(--transition);
}

/* Quran text */
.quran-text {
  font-family: var(--font-quran);
  font-size: clamp(22px, 4vw, 30px);
  line-height: 2.4;
}
```

### Tailwind Config
```js
// tailwind.config.js
module.exports = {
  content: ['./src/**/*.{js,jsx}'],
  darkMode: ['class', '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: '#1A5C3A', light: '#2E7D52', hover: '#154d30' },
        accent: { DEFAULT: '#C9A84C', light: '#E8C96B' },
        noor: {
          bg: '#F9F5EE',
          card: '#FFFFFF',
          border: '#E2DDD4',
          muted: '#6B7C6F',
        }
      },
      fontFamily: {
        quran: ['Amiri Quran', 'serif'],
        ui: ['Cairo', 'sans-serif'],
      },
      borderRadius: {
        card: '16px',
        btn: '12px',
      }
    }
  }
}
```

---

## Data Loading Strategy

### dataLoader.js
```js
// Lazy load quran data
export const loadSurahsList = async () => {
  const data = await import('../data/quran/surahs_name.json')
  return data.default
}

export const loadSurah = async (surahNumber) => {
  const data = await import('../data/quran/quran.json')
  return data.default.filter(a => a.surah === surahNumber)
}

export const loadJuz = async () => {
  return (await import('../data/quran/juz.json')).default
}

export const loadTajweedAya = async (surahNum, ayahNum) => {
  // Load from tajweed_aya folder — file naming convention: {surah}_{ayah}.json or similar
  try {
    const data = await import(`../data/quran_data/tajweed_aya/${surahNum}_${ayahNum}.json`)
    return data.default
  } catch { return null }
}

export const loadWordTasreef = async (surahNum, ayahNum) => {
  try {
    const data = await import(`../data/quran_data/word_tasreef/${surahNum}_${ayahNum}.json`)
    return data.default
  } catch { return null }
}

export const loadWordEerab = async (surahNum, ayahNum) => {
  try {
    const data = await import(`../data/quran_data/word_eerab/${surahNum}_${ayahNum}.json`)
    return data.default
  } catch { return null }
}

export const loadBukhariBook = async (bookNumber) => {
  const data = await import(`../data/hadiths/bukhari_books/book_${bookNumber}.json`)
  return data.default
}

export const loadMuslimBook = async (bookNumber) => {
  const data = await import(`../data/hadiths/muslim_books/book_${bookNumber}.json`)
  return data.default
}
```

---

## Pages — Detailed Requirements

---

### 📌 App.jsx — Routing
```jsx
// Routes:
/ → Home
/quran → Quran (surah list)
/quran/:surahId → SurahPage
/hadith → Hadith (book list)
/hadith/:collection/:bookId → HadithBook
/azkar → Azkar categories
/azkar/:category → AzkarCategory
/tafseer → Tafseer home
/tafseer/:surahId → TafseerSurah
/prayer → PrayerTimes
/prayer-tracker → PrayerTracker
/qibla → Qibla
/notifications → Notifications
```

---

### 🏠 Home.jsx

**Sections (top to bottom):**

1. **Header Bar**
   - Right: Logo "نور" in green + sun/moon theme toggle
   - Left: Location button (📍 city name from geolocation)

2. **Prayer Hero Card** (full width, gradient background)
   - Background: gradient image based on time of day:
     - Fajr: dark blue gradient
     - Dhuhr: bright sky
     - Asr: warm orange
     - Maghrib: sunset red/orange
     - Isha: dark night
   - Hijri date (top right) + calendar icon
   - Current prayer name + time (large, bold)
   - Next prayer countdown (golden badge "موعد الصلاة القادمة بعد HH:MM")
   - Prayer times row: Fajr | Shuruq | Dhuhr | Asr | Maghrib | Isha
     (each: weather icon + name + time)

3. **Daily Quote Card** ⭐
   - Randomly shows either a Quran ayah OR a hadith
   - Rotates daily (seeded by date so same quote all day)
   - If Ayah: shows ayah text + surah name + ayah number
   - If Hadith: shows hadith text + narrator + collection (Bukhari/Muslim)
   - Bookmark icon + share icon
   - Subtle golden border, cream background
   - Label badge: "آية اليوم" or "حديث اليوم"

4. **Quick Tools Grid** (2×3 or horizontal scroll)
   - القرآن الكريم 📖
   - الأذكار 🤲
   - التسبيح 📿
   - القبلة 🧭
   - التفسير والمعاني ✨
   - تتبع الصلاة ✅

5. **Today's Hadith** (separate from daily quote — always a hadith)
   - Full hadith card with narrator, muhaddith, text

---

### 📖 Quran.jsx

**Features:**
- Search bar (searches surah names)
- Tabs: "السورة 114" | "الأجزاء 30"
- In Surah tab: list all 114 surahs from `surahs_name.json`
  - Each: number (in decorative circle) + Arabic name + English name + ayah count + Makki/Madani badge + bookmark icon
  - Show reading progress bar under each surah (from store)
- In Juz tab: grouped by juz from `juz.json`
  - Collapsible juz sections with surah list inside

---

### 📄 SurahPage.jsx

**Layout:**
- Header: Surah name + back arrow + bookmark + share icons
- Bismillah (except Surah 9 and 1's display)
- Ayahs rendered with `AyahDisplay` component

**AyahDisplay Component:**
- If `tajweed_aya` data exists for this ayah: render with tajweed color coding
  - Red: Qalqalah
  - Green: Ghunnah  
  - Blue: Madd
  - etc. (use whatever color scheme is in the data)
- If not: render plain text from `quran_hafs.json`
- Each word is clickable → WordTooltip modal showing:
  - Word meaning
  - Tasreef (morphology) from `word_tasreef` data
  - I'rab (grammar analysis) from `word_eerab` data
- Ayah number in decorative circle (gradient green-to-gold)
- Long press on ayah → context menu: copy, bookmark, share, tafseer

**Audio Player (QuranPlayer):**
- Fixed bottom bar (appears when playing)
- Audio source: `https://cdn.islamic.network/quran/audio/128/{reciterCode}/{surahNumber}{ayahNumber:3digits}.mp3`
- Example: `https://cdn.islamic.network/quran/audio/128/ar.alafasy/001001.mp3`
- Controls: repeat | prev ayah | play/pause | next ayah | volume | headphones
- Progress bar (seekable)
- Time display
- Currently playing ayah highlight (scroll to it)

**Reciters (ReciterSelector):**
```js
const RECITERS = [
  { id: 'ar.abdulbasitmurattal', name: 'عبد الباسط عبد الصمد', nameEn: 'Abdul Basit' },
  { id: 'ar.alafasy', name: 'مشاري العفاسي', nameEn: 'Mishary Alafasy' },
  { id: 'ar.mahermuaiqly', name: 'ماهر المعيقلي', nameEn: 'Maher Al Muaiqly' },
  { id: 'ar.saoodshuraym', name: 'سعود الشريم', nameEn: 'Saud Al-Shuraim' },
  { id: 'ar.abdurrahmaansudais', name: 'عبد الرحمن السديس', nameEn: 'AbdurRahmaan As-Sudais' },
  { id: 'ar.husary', name: 'محمود خليل الحصري', nameEn: 'Mahmoud Khalil Al-Husary' },
]
```
- Tabs: Arabic reciters | English translation audio
- Grid of reciter cards with photo placeholder + name + checkmark if selected

---

### 📚 Hadith.jsx

**Structure:**
- Tabs: "صحيح البخاري" | "صحيح مسلم"
- List of books for each collection
- Book card: book number + book name + hadith count
- Click → load hadiths for that book

**HadithCard:**
- Narrator (الراوي) + Muhaddith (المحدث)
- Hadith text (Arabic, large readable font)
- Collection badge (Bukhari/Muslim) + grade badge (صحيح)
- Icons: bookmark + share + "تفسير الحديث" link
- Published date (if in data)

**Search:**
- Full-text search across loaded hadiths
- Highlight matching text

---

### 🤲 Azkar.jsx + AzkarCategory.jsx

**Categories (hardcoded data since no external API):**
```js
const AZKAR_CATEGORIES = [
  {
    id: 'sabah', name: 'أذكار الصباح', desc: 'ابدأ يومك بذكر الله، طمأنينة وبركة حق المساء',
    total: 21, icon: '🌅',
    azkar: [ /* array of zikr objects */ ]
  },
  { id: 'masaa', name: 'أذكار المساء', desc: 'اختم يومك بذكر الله، سكينة وحفظ حق الصباح', total: 21, icon: '🌇' },
  { id: 'nawm', name: 'أذكار النوم', desc: 'اذكر الله قبل نومك، ونام على طمأنينة', total: 10, icon: '🌙' },
  { id: 'istiqaz', name: 'أذكار الاستيقاظ', desc: 'ابدأ يومك بحمد الله مع أول استيقاظ', total: 6, icon: '☀️' },
  { id: 'qablaSalah', name: 'أذكار قبل الصلاة', desc: 'تهيأ للصلاة بذكر الله وحضور القلب', total: 8, icon: '🕌' },
  { id: 'badSalah', name: 'أذكار بعد الصلاة', desc: 'اختم صلاتك بذكر الله وشكره', total: 12, icon: '📿' },
]
```

**Each Zikr object:**
```js
{
  id: 1,
  text: 'اللهم بك أصبحنا وبك أمسينا...',
  count: 1,    // required repetitions
  reference: 'أبو داود',
  benefit: 'حفظ طوال اليوم',
  transliteration: 'Allahumma bika asbahna...',
  translation: 'O Allah, by You we enter the morning...',
  ameen_tafseer: 'يدعو المسلم ربه أن يحفظه...',
  // Tafseer in Egyptian Arabic:
  ameen_tafseer: 'بتقول لربنا إنت اللي خلينا نصحى النهارده...'
}
```

**AzkarCategory Page:**
- Shows one zikr at a time (swipeable or next/prev buttons)
- Center: zikr text in large Arabic font (var(--font-quran))
- Below text: "X مرات" + hand icon
- Big circular counter button (animated ring fills as you count)
- When complete: green checkmark + move to next automatically
- Progress: "1 / 21 — اسم الذكر"
- Daily progress saved to localStorage (resets at midnight)

**Progress Circle on category cards:**
- Shows today's progress (from store)
- If untouched: gray ring
- Partial: green partial ring
- Complete: full green ring + checkmark

---

### 🧭 Qibla.jsx

```jsx
// Logic:
// 1. Get user coordinates via Geolocation API
// 2. Calculate Qibla angle: 
//    const KAABA = { lat: 21.4225, lng: 39.8262 }
//    Use spherical bearing formula
// 3. Use DeviceOrientationEvent to get compass heading
// 4. SVG compass rotates based on (qiblaAngle - compassHeading)

// UI:
// - Map thumbnail (static image or embedded small map)
// - Country + distance from Mecca
// - Instruction text
// - Animated SVG compass (golden ring, cardinal directions, Kaaba icon in center)
// - Qibla angle text: "141° جنوب شرقي"
```

---

### ⏰ PrayerTimes.jsx

**Data source:** Aladhan API
```js
// usePrayerTimes.js
const fetchPrayerTimes = async (lat, lng, date) => {
  const url = `https://api.aladhan.com/v1/timings/${date}?latitude=${lat}&longitude=${lng}&method=5`
  const res = await fetch(url)
  const data = await res.json()
  return data.data.timings
}
// Cache in localStorage with date key — only refetch if date changes
```

**UI:**
- Hero card with gradient background (changes with current prayer time)
- Next prayer highlighted + countdown timer (updates every second)
- Full prayer schedule table
- Toggle for each prayer notification (stored in localStorage)
- Method selector (calculation method)
- Monthly view button

---

### ✅ PrayerTracker.jsx

```js
// Data structure in localStorage:
{
  "2024-01-15": {
    fajr: true,
    shuruq: false,
    dhuhr: true,
    asr: false,
    maghrib: true,
    isha: true
  }
}
```

**UI:**
- Date navigation (prev/next day) with Hijri date
- List of 6 prayers with checkbox + time
- Toggle notifications per prayer
- Weekly stats: completion percentage
- Streak counter (consecutive days with all prayers)
- Monthly calendar heatmap (green intensity = completion rate)

---

### ✨ Tafseer.jsx + TafseerSurah.jsx

**Tafseer Home:**
- Cards: تفسير القرآن | تفسير الأذكار | تفسير الأحاديث | تفسير الأدعية | تفسير السيرة
- Click "تفسير القرآن" → surah selection (same as Quran list)

**TafseerSurah — 3 Tabs:**

**Tab 1: المعنى الإجمالي**
- Full surah text at top
- Section: "المعنى الإجمالي"
- Classical tafseer text (hardcode for top 10 surahs at minimum, or use static data)
- Source badge: "ابن كثير" or "تفسير السعدي"

**Tab 2: تفسير الآيات**
- Ayah-by-ayah or group-by-group
- Each group in a rounded card:
  - Ayah text (highlighted in gold box)
  - Classical Arabic tafseer below
  - Clickable words

**Tab 3: بالعربي البسيط والتطبيق العملي** ⭐
- Two sub-sections:

**🗣️ بالعربي البسيط:**
  - Same ayahs rewritten in colloquial Arabic
  - Note: "هذا التفسير مبسط لتقريب المعنى"

**🌱 التطبيق العملي في حياتك:**
  - For each section of ayahs:
    - "إيه اللي المفروض نعمله؟"
    - Bullet list of practical actions
    - "تحدي الأسبوع" badge with suggested action
    - "تأمل" section for reflection

Note: For Tafseer Tab 3, build the data structure and populate at minimum Surah Al-Fatiha, Al-Ikhlas, Al-Falaq, Al-Nas, Al-Asr as full examples. Others can show "قريباً" placeholder.

---

### 🔔 Notifications.jsx (UI Only — no real push)
- Filter tabs: الجميع | الصلاة | الأذكار | الأحاديث | التسبيح
- Notification cards from a static/mock data array
- Unread dot indicator
- Clear all button

---

## Daily Quote Feature (useDailyQuote.js) ⭐

```js
// Logic:
// 1. Get today's date as seed: new Date().toDateString()
// 2. Hash the seed to a number
// 3. Use that number to deterministically pick:
//    - Even day: show Quran ayah
//    - Odd day: show Hadith
// 4. Pick from a curated list (or random from loaded data)
// 5. Store in localStorage with date key
// 6. Same quote shown all day, changes at midnight

const getDailyQuote = () => {
  const today = new Date().toDateString()
  const cached = localStorage.getItem(`daily_quote_${today}`)
  if (cached) return JSON.parse(cached)
  
  const seed = hashString(today)
  const isAyah = seed % 2 === 0
  
  let quote
  if (isAyah) {
    // Pick from curated high-meaning ayahs list
    const ayahs = CURATED_AYAHS // hardcoded array of ~50 meaningful ayahs
    quote = { type: 'ayah', ...ayahs[seed % ayahs.length] }
  } else {
    // Pick from loaded Bukhari/Muslim hadiths
    const hadiths = CURATED_HADITHS // hardcoded array of ~50 short meaningful hadiths
    quote = { type: 'hadith', ...hadiths[seed % hadiths.length] }
  }
  
  localStorage.setItem(`daily_quote_${today}`, JSON.stringify(quote))
  return quote
}
```

**DailyQuoteCard component:**
```jsx
// If ayah:
<div className="daily-quote-card ayah-type">
  <Badge>🌟 آية اليوم</Badge>
  <p className="quran-text">{ayahText}</p>
  <span>سورة {surahName} - الآية {ayahNumber}</span>
  <BookmarkIcon /> <ShareIcon />
</div>

// If hadith:
<div className="daily-quote-card hadith-type">
  <Badge>📜 حديث اليوم</Badge>
  <p>{hadithText}</p>
  <span>رواه {narrator} | {collection}</span>
  <BookmarkIcon /> <ShareIcon />
</div>
```

---

## Zustand Stores

### useAppStore.js
```js
{
  theme: 'light', // 'light' | 'dark'
  language: 'ar', // 'ar' | 'en'
  location: { lat, lng, city, country },
  toggleTheme: () => {},
  setLocation: (loc) => {},
}
// Persist to localStorage
```

### useQuranStore.js
```js
{
  bookmarks: [], // [{surah, ayah, text, date}]
  readingProgress: {}, // {surahNumber: lastAyahRead}
  currentReciter: 'ar.alafasy',
  fontSize: 'medium', // 'small' | 'medium' | 'large'
  addBookmark: (ayah) => {},
  removeBookmark: (id) => {},
  updateProgress: (surah, ayah) => {},
  setReciter: (id) => {},
}
```

### useAzkarStore.js
```js
{
  dailyProgress: {}, // {date: {categoryId: {zikrIndex: countDone}}}
  getTodayProgress: (categoryId) => {},
  incrementCount: (categoryId, zikrIndex) => {},
  resetDaily: () => {}, // called when date changes
}
```

### usePrayerStore.js
```js
{
  prayerTimes: {}, // cached prayer times by date
  tracking: {}, // {date: {prayerName: boolean}}
  notifications: {fajr: true, ...},
  markPrayer: (date, prayer, done) => {},
  toggleNotification: (prayer) => {},
  getStreak: () => number,
  getWeekStats: () => {},
}
```

---

## Layout Components

### Layout.jsx
```jsx
// Desktop: Sidebar (280px) + main content area
// Mobile: Bottom Nav + full-width content
// Header is part of each page (not global)
```

### Sidebar.jsx (Desktop only, hidden on mobile)
```jsx
// Logo "نور" at top
// Navigation links with icons:
// - الرئيسية (Home icon)
// - القرآن الكريم (Book icon)
// - الأحاديث (Scroll icon)
// - الأذكار (Rosary icon)
// - التفسير والمعاني (Star icon)
// - مواقيت الصلاة (Clock icon)
// - تتبع الصلاة (CheckCircle icon)
// - القبلة (Compass icon)
// Active state: green background + accent left border
// Bottom: Theme toggle + settings
```

### BottomNav.jsx (Mobile only)
```jsx
// 5 items:
// الرئيسية | القرآن | [CENTER BUTTON - Mosque icon] | الصلاة | المزيد
// Center button: larger, green circle, mosque SVG icon
// Active: green icon + label
```

---

## Animation Requirements

```jsx
// Page transitions: fade + slight slide (0.2s)
// Card hover: translateY(-2px) + shadow increase
// Counter button: ring fill animation (SVG stroke-dashoffset)
// Prayer countdown: smooth number roll
// Compass: smooth rotation
// Ayah highlight during audio: yellow background pulse
// Bookmark: bounce animation on add
// Dark mode toggle: smooth 0.3s transition on all colors
```

---

## Responsive Breakpoints

```
Mobile:  < 768px  → BottomNav, full width pages, font-size adjustments
Tablet:  768-1024px → Collapsible sidebar or bottom nav
Desktop: > 1024px → Full sidebar visible
```

---

## Important Implementation Notes

1. **RTL**: Set `dir="rtl"` on `<html>`. All flexbox layouts should be RTL-aware.

2. **Quran data loading**: Lazy load per surah — don't load all 6236 ayahs at once. Use `React.lazy` + `Suspense` with skeleton loaders.

3. **Hadith data loading**: Load per book on demand. Show skeleton cards while loading.

4. **Prayer times**: Cache in localStorage with date key. Refetch only when date changes or location changes.

5. **Word data files**: Check actual filename pattern in `word_tasreef/`, `word_eerab/`, `tajweed_aya/` folders and adapt `dataLoader.js` accordingly. Print a few filenames to understand naming convention.

6. **Audio**: Use a single Audio instance managed in useAudioPlayer hook. Preload next ayah while current plays.

7. **Qibla**: Request `DeviceOrientationEvent` permission on iOS 13+. Show fallback if not supported.

8. **Daily Quote**: Must be deterministic per day — same quote shown to all users on same day (no server needed, just date-seeded random).

9. **Curated data for Daily Quote**: Manually create `src/data/curatedAyahs.js` and `src/data/curatedHadiths.js` with ~30-50 items each from your JSON files. Pick meaningful, well-known ones.

10. **Tafseer Tab 3 (Colloquial)**: Create `src/data/tafseer/colloquial/` folder with at minimum `1.js` (Al-Fatiha), `112.js` (Al-Ikhlas), `113.js` (Al-Falaq), `114.js` (An-Nas), `103.js` (Al-Asr) as complete examples. Structure:
```js
export default {
  surah: 1,
  overview_colloquial: "ربنا بيقولنا إن الحمد...",
  practical_application: [
    {
      ayahs: "1-7",
      colloquial: "...",
      actions: ["...", "..."],
      weekly_challenge: "...",
      reflection: "..."
    }
  ]
}
```

---

## Start Command
```bash
npm create vite@latest noor -- --template react
cd noor
npm install react-router-dom zustand lucide-react
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

Then copy all data files to `src/data/` and start building components in this order:
1. Design system (globals.css + tailwind.config.js)
2. Store setup (Zustand)
3. Layout + routing
4. Home page
5. Quran list + surah page
6. Prayer times
7. Azkar
8. Hadith
9. Tafseer
10. Qibla + Prayer tracker
11. Notifications + polish