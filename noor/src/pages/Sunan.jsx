import { useMemo, useState } from 'react';
import Card from '../components/ui/Card';
import sunanData from '../data/sunan/sunan.json';

const Sunan = () => {
    const [selectedCategory, setSelectedCategory] = useState('الكل');

    const categories = useMemo(() => {
        const unique = new Set();
        sunanData.forEach((item) => {
            if (item?.category) unique.add(item.category);
        });
        return ['الكل', ...Array.from(unique)];
    }, []);

    const filteredSunan = useMemo(() => {
        if (selectedCategory === 'الكل') return sunanData;
        return sunanData.filter((item) => item.category === selectedCategory);
    }, [selectedCategory]);

    return (
        <div className="max-w-6xl mx-auto px-4 py-6 space-y-6">
            <div className="flex flex-col gap-2">
                <h1 className="text-2xl font-bold text-noor-text">سنن اليوم</h1>
                <p className="text-sm text-noor-muted">اختر التصنيف لاستعراض السنن المرتبطة به</p>
            </div>

            <Card className="p-5 border border-noor-border shadow-sm bg-noor-card">
                <div className="flex flex-wrap gap-2">
                    {categories.map((category) => (
                        <button
                            key={category}
                            type="button"
                            onClick={() => setSelectedCategory(category)}
                            className={`px-3 py-1.5 rounded-full text-xs border transition-colors ${selectedCategory === category
                                ? 'bg-primary text-white border-primary'
                                : 'bg-noor-bg-secondary text-noor-text border-noor-border hover:border-primary/40'
                                }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>
            </Card>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {filteredSunan.map((item, index) => (
                    <Card key={`${item.title}-${index}`} className="p-4 border border-noor-border shadow-sm bg-noor-card">
                        <h3 className="font-bold text-noor-text text-sm mb-2">{item.title}</h3>
                        <p className="text-xs text-noor-muted leading-relaxed mb-3">{item.description}</p>
                        <div className="flex items-center justify-between text-[11px] text-noor-muted">
                            <span className="px-2 py-1 rounded-full bg-noor-bg-secondary">{item.category}</span>
                            <span>{item.evidence}</span>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
};

export default Sunan;
