// Hijri date conversion utilities
const HIJRI_MONTHS = [
    'محرم', 'صفر', 'ربيع الأول', 'ربيع الثاني',
    'جمادى الأولى', 'جمادى الآخرة', 'رجب', 'شعبان',
    'رمضان', 'شوال', 'ذو القعدة', 'ذو الحجة'
];

export const getHijriDate = (date = new Date()) => {
    // Using Intl.DateTimeFormat for Arabic locale
    const formatter = new Intl.DateTimeFormat('ar-SA-u-ca-islamic', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        calendar: 'islamic-umalqura'
    });

    const parts = formatter.formatToParts(date);
    const day = parts.find(p => p.type === 'day')?.value || '';
    const month = parts.find(p => p.type === 'month')?.value || '';
    const year = parts.find(p => p.type === 'year')?.value || '';

    return {
        day: parseInt(day),
        month: month,
        year: parseInt(year),
        formatted: `${day} ${month} ${year} هـ`
    };
};

export const getHijriMonthName = (monthIndex) => {
    return HIJRI_MONTHS[monthIndex] || '';
};

export const isRamadan = () => {
    const hijri = getHijriDate();
    return hijri.month === 'رمضان';
};