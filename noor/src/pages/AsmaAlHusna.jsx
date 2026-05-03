import Card from '../components/ui/Card';
import namesOfAllah from '../data/asma_allah_alhusna/names_of_allah.json';

const AsmaAlHusna = () => {
    return (
        <div className="max-w-6xl mx-auto px-4 py-6 space-y-6">
            <div className="flex flex-col gap-2">
                <h1 className="text-2xl font-bold text-noor-text">أسماء الله الحسنى</h1>
                <p className="text-sm text-noor-muted">تأمل في معاني الأسماء وصفاتها</p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {namesOfAllah.map((name) => (
                    <Card key={name.id} className="p-4 border border-noor-border shadow-sm bg-noor-card">
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-lg font-bold text-primary">{name.name}</span>
                            <span className="text-xs text-noor-muted">{name.name_translation}</span>
                        </div>
                        <p className="text-xs text-noor-muted leading-relaxed">{name.text}</p>
                    </Card>
                ))}
            </div>
        </div>
    );
};

export default AsmaAlHusna;
