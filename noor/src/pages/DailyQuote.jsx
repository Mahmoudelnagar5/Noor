import { useMemo } from 'react';
import Card from '../components/ui/Card';
import dailyQuotes from '../data/quota/daily_quotes.json';

const getDateKey = () => new Date().toISOString().slice(0, 10);

const getDailyQuote = (quotes) => {
    if (!Array.isArray(quotes) || quotes.length === 0) return null;
    const dateKey = getDateKey();
    let hash = 0;
    for (let i = 0; i < dateKey.length; i += 1) {
        hash = (hash * 31 + dateKey.charCodeAt(i)) % quotes.length;
    }
    return quotes[hash];
};

const DailyQuote = () => {
    const dailyQuote = useMemo(() => getDailyQuote(dailyQuotes), []);

    return (
        <div className="max-w-4xl mx-auto px-4 py-6 space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-noor-text">اقتباس اليوم</h1>
                <p className="text-sm text-noor-muted">اقتباس واحد يتجدد يوميا تلقائيا</p>
            </div>

            <Card className="p-6 border border-noor-border shadow-sm bg-noor-card">
                <div className="bg-noor-bg-secondary rounded-2xl p-6">
                    <p className="quran-text text-2xl leading-loose text-noor-text text-center">
                        {dailyQuote?.text || 'لا يوجد اقتباس اليوم.'}
                    </p>
                    <p className="mt-6 text-sm text-center text-noor-muted">
                        {dailyQuote?.source || '—'}
                    </p>
                </div>
            </Card>
        </div>
    );
};

export default DailyQuote;
