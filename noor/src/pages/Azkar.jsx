import { Link } from 'react-router-dom';
import { AZKAR_CATEGORIES } from '../data/azkarData';
import Card from '../components/ui/Card';
import ProgressCircle from '../components/ui/ProgressCircle';
import useAzkarStore from '../store/useAzkarStore';

const Azkar = () => {
    const { getCategoryProgress } = useAzkarStore();

    return (
        <div className="p-4 max-w-4xl mx-auto" dir="rtl">
            {/* Header */}
            <div className="mb-6">
                <h1 className="text-3xl font-bold text-primary mb-2 font-quran">الأذكار</h1>
                <p className="text-noor-muted text-sm">اذكر الله يذكرك، واحفظ الله يحفظك</p>
            </div>

            {/* Categories Grid */}
            <div className="grid gap-4 md:grid-cols-2">
                {AZKAR_CATEGORIES.map((category) => {
                    const progress = getCategoryProgress(category.id, category.total);

                    return (
                        <Link key={category.id} to={`/azkar/${category.id}`}>
                            <Card className="group cursor-pointer hover:border-primary/50 transition-all overflow-hidden">
                                <div className="flex items-center gap-4">
                                    {/* Icon Circle */}
                                    <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl flex items-center justify-center">
                                        <span className="text-3xl">{category.icon}</span>
                                    </div>

                                    {/* Content */}
                                    <div className="flex-1 min-w-0">
                                        <h3 className="text-lg font-bold text-noor-text group-hover:text-primary transition-colors mb-1">
                                            {category.name}
                                        </h3>
                                        <p className="text-sm text-noor-muted line-clamp-2">{category.desc}</p>
                                        <p className="text-xs text-noor-muted mt-2">{category.total} أذكار</p>
                                    </div>

                                    {/* Progress Circle */}
                                    <ProgressCircle
                                        progress={progress.percentage}
                                        showCheckmark={progress.percentage >= 100}
                                    />
                                </div>
                            </Card>
                        </Link>
                    );
                })}
            </div>

            {/* Daily Reminder Section */}
            <div className="mt-8 p-6 bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl border border-primary/20">
                <h2 className="text-xl font-bold text-primary mb-2 font-quran text-center">فضل الأذكار</h2>
                <p className="text-noor-text text-center mb-4">
                    "ألا بذكر الله تطمئن القلوب"
                </p>
                <p className="text-sm text-noor-muted text-center">
                    سورة الرعد - الآية 28
                </p>
            </div>
        </div>
    );
};

export default Azkar;