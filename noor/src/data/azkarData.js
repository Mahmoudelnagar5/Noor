// Azkar categories sourced from azkar.json
import AZKAR_RAW from './azkar/azkar.json';

const CATEGORY_META = [
    { id: 'sabah', name: 'أذكار الصباح', desc: 'ابدأ يومك بذكر الله، طمأنينة وبركة', icon: '🌅' },
    { id: 'masaa', name: 'أذكار المساء', desc: 'اختم يومك بذكر الله، سكينة وحفظ', icon: '🌇' },
    { id: 'postPrayer', name: 'أذكار بعد السلام من الصلاة المفروضة', desc: 'اذكار بعد الصلاة المفروضة', icon: '🕌' },
    { id: 'tasbeeh', name: 'تسابيح', desc: 'تسابيح واذكار متنوعة', icon: '📿' },
    { id: 'nawm', name: 'أذكار النوم', desc: 'اذكر الله قبل نومك، ونام على طمأنينة', icon: '🌙' },
    { id: 'istiqaz', name: 'أذكار الاستيقاظ', desc: 'ابدأ يومك بحمد الله مع أول استيقاظ', icon: '☀️' },
    { id: 'quranDua', name: 'أدعية قرآنية', desc: 'ادعية مأثورة من القرآن الكريم', icon: '📖' },
    { id: 'prophetsDua', name: 'أدعية الأنبياء', desc: 'ادعية الانبياء عليهم السلام', icon: '🌟' }
];

const flattenItems = (items) => {
    if (!Array.isArray(items)) return [];
    return items.flatMap((item) => Array.isArray(item) ? item : item);
};

const cleanContent = (value) => {
    if (!value) return '';
    return value
        .replace(/\\n',\s*'/g, ' ')
        .replace(/\\n/g, ' ')
        .replace(/'+/g, '')
        .replace(/\s+/g, ' ')
        .trim();
};

const normalizeAzkar = (items) => {
    return flattenItems(items)
        .filter((item) => item && item.content && item.category !== 'stop')
        .map((item, index) => ({
            id: index,
            text: cleanContent(item.content),
            count: Number.parseInt(item.count, 10) || 1,
            reference: item.reference || '',
            benefit: item.description || ''
        }));
};

export const AZKAR_CATEGORIES = CATEGORY_META.map((category) => {
    const rawItems = AZKAR_RAW[category.name] || [];
    const azkar = normalizeAzkar(rawItems);
    return {
        ...category,
        total: azkar.length,
        azkar
    };
});
export default AZKAR_CATEGORIES;