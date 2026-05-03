import { Link } from 'react-router-dom';
import { BookOpen, Scroll, MessageCircle, Heart } from 'lucide-react';
import Card from '../components/ui/Card';

const TAFSEER_CATEGORIES = [
    { path: '/tafseer/quran', label: 'تفسير القرآن', icon: BookOpen, desc: 'تفسير آيات القرآن الكريم' },
    { path: '/azkar', label: 'تفسير الأذكار', icon: MessageCircle, desc: 'شرح ومعاني الأذكار' },
    { path: '/hadith', label: 'تفسير الأحاديث', icon: Scroll, desc: 'شرح الأحاديث النبوية' },
];

const Tafseer = () => {
    return (
        <div className="p-4 max-w-4xl mx-auto">
            <h1 className="text-2xl font-bold text-primary mb-2">التفسير والمعاني</h1>
            <p className="text-noor-muted mb-6">فهم أعمق لكلام الله وسنة رسوله</p>

            <div className="grid gap-4 md:grid-cols-2">
                {TAFSEER_CATEGORIES.map((cat) => (
                    <Link key={cat.path} to={cat.path}>
                        <Card className="group">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                                    <cat.icon size={24} className="text-primary" />
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-primary group-hover:text-primary-hover transition-colors">
                                        {cat.label}
                                    </h3>
                                    <p className="text-sm text-noor-muted">{cat.desc}</p>
                                </div>
                            </div>
                        </Card>
                    </Link>
                ))}
            </div>

            {/* Quick access to short surahs */}
            <div className="mt-8">
                <h2 className="text-lg font-bold mb-3">سور قصيرة مع تفسير</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {[
                        { number: 1, name: 'الفاتحة' },
                        { number: 112, name: 'الإخلاص' },
                        { number: 113, name: 'الفلق' },
                        { number: 114, name: 'الناس' },
                        { number: 103, name: 'العصر' },
                        { number: 108, name: 'الكوثر' },
                        { number: 109, name: 'الكافرون' },
                        { number: 110, name: 'النصر' },
                    ].map((surah) => (
                        <Link key={surah.number} to={`/tafseer/${surah.number}`}>
                            <Card className="text-center p-3 hover:border-primary/30 transition-colors">
                                <span className="text-sm font-bold text-primary">{surah.name}</span>
                            </Card>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Tafseer;