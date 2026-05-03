import { Link } from 'react-router-dom';
import { BookOpen, Clock, Compass, CircleHelp, Scroll, Star, CheckCircle, ArrowLeft } from 'lucide-react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';

const FEATURES = [
    {
        icon: BookOpen,
        title: 'القرآن الكريم',
        description: 'اقرأ واستمع للقرآن الكريم مع التفسير والتجويد',
        color: 'from-emerald-500 to-teal-600'
    },
    {
        icon: Clock,
        title: 'مواقيت الصلاة',
        description: 'تعرف على مواقيت الصلاة الدقيقة حسب موقعك',
        color: 'from-blue-500 to-indigo-600'
    },
    {
        icon: Compass,
        title: 'اتجاه القبلة',
        description: 'حدد اتجاه القبلة بدقة من أي مكان في العالم',
        color: 'from-amber-500 to-orange-600'
    },
    {
        icon: CircleHelp,
        title: 'الأذكار والأدعية',
        description: 'أذكار الصباح والمساء وأدعية متنوعة',
        color: 'from-purple-500 to-pink-600'
    },
    {
        icon: Scroll,
        title: 'الأحاديث النبوية',
        description: 'مجموعة مختارة من الأحاديث الصحيحة',
        color: 'from-green-500 to-emerald-600'
    },
    {
        icon: Star,
        title: 'التفسير والمعاني',
        description: 'فهم كتاب الله مع التفسير الميسر',
        color: 'from-rose-500 to-red-600'
    },
];

const Landing = () => {
    return (
        <div className="min-h-screen bg-noor-bg" dir="rtl">
            {/* Navigation */}
            <nav className="fixed top-0 left-0 right-0 z-50 bg-noor-bg/80 backdrop-blur-lg border-b border-noor-border">
                <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center">
                            <span className="text-white text-xl font-bold">نور</span>
                        </div>
                        <span className="text-xl font-bold text-primary">نور</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <Link to="/login">
                            <Button variant="ghost" size="sm">تسجيل الدخول</Button>
                        </Link>
                        <Link to="/register">
                            <Button variant="primary" size="sm">إنشاء حساب</Button>
                        </Link>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="pt-32 pb-20 px-4">
                <div className="max-w-7xl mx-auto">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div className="text-center lg:text-right">
                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-noor-text mb-6 leading-tight">
                                تطبيق <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">نور</span>
                                <br />
                                رفيقك الإسلامي الشامل
                            </h1>
                            <p className="text-lg text-noor-muted mb-8 max-w-xl mx-auto lg:mx-0">
                                القرآن الكريم، مواقيت الصلاة، الأذكار، الأحاديث النبوية، اتجاه القبلة والمزيد في تطبيق واحد متكامل
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                                <Link to="/register">
                                    <Button variant="primary" size="lg" className="w-full sm:w-auto">
                                        ابدأ رحلتك الآن
                                        <ArrowLeft className="me-2" size={20} />
                                    </Button>
                                </Link>
                                <Link to="/quran">
                                    <Button variant="outline" size="lg" className="w-full sm:w-auto">
                                        استكشف التطبيق
                                    </Button>
                                </Link>
                            </div>
                        </div>
                        <div className="relative">
                            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-3xl blur-3xl"></div>
                            <div className="relative bg-noor-card rounded-3xl border border-noor-border p-8 shadow-2xl">
                                <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl p-6 mb-6">
                                    <p className="quran-text text-2xl text-center leading-loose text-noor-text">
                                        بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
                                    </p>
                                </div>
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between p-4 bg-noor-bg-secondary rounded-xl">
                                        <div className="flex items-center gap-3">
                                            <Clock className="text-primary" size={24} />
                                            <div>
                                                <p className="font-medium text-noor-text">الصلاة القادمة</p>
                                                <p className="text-sm text-noor-muted">العصر</p>
                                            </div>
                                        </div>
                                        <span className="text-2xl font-bold text-primary">03:45</span>
                                    </div>
                                    <div className="flex items-center justify-between p-4 bg-noor-bg-secondary rounded-xl">
                                        <div className="flex items-center gap-3">
                                            <BookOpen className="text-accent" size={24} />
                                            <div>
                                                <p className="font-medium text-noor-text">ورد اليوم</p>
                                                <p className="text-sm text-noor-muted">سورة البقرة</p>
                                            </div>
                                        </div>
                                        <span className="text-lg font-bold text-accent">١٥ آية</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-20 px-4 bg-noor-bg-secondary">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-noor-text mb-4">
                            مميزات <span className="text-primary">تطبيق نور</span>
                        </h2>
                        <p className="text-noor-muted max-w-2xl mx-auto">
                            كل ما تحتاجه في حياتك الإسلامية اليومية في مكان واحد
                        </p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {FEATURES.map((feature, index) => (
                            <Card key={index} className="border border-noor-border bg-noor-card hover:border-primary/50 transition-colors">
                                <div className={`w-14 h-14 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center mb-4`}>
                                    <feature.icon className="text-white" size={28} />
                                </div>
                                <h3 className="text-xl font-bold text-noor-text mb-2">{feature.title}</h3>
                                <p className="text-noor-muted">{feature.description}</p>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 px-4">
                <div className="max-w-4xl mx-auto text-center">
                    <div className="bg-gradient-to-br from-primary/20 via-noor-card to-accent/20 rounded-3xl p-12 border border-noor-border">
                        <h2 className="text-3xl md:text-4xl font-bold text-noor-text mb-4">
                            ابدأ رحلتك الإيمانية اليوم
                        </h2>
                        <p className="text-noor-muted mb-8 max-w-xl mx-auto">
                            انضم إلى آلاف المستخدمين الذين يعتمدون على تطبيق نور في حياتهم اليومية
                        </p>
                        <Link to="/register">
                            <Button variant="accent" size="lg">
                                إنشاء حساب مجاني
                                <ArrowLeft className="me-2" size={20} />
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-8 px-4 border-t border-noor-border">
                <div className="max-w-7xl mx-auto text-center">
                    <div className="flex items-center justify-center gap-3 mb-4">
                        <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
                            <span className="text-white text-sm font-bold">نور</span>
                        </div>
                        <span className="text-lg font-bold text-primary">نور</span>
                    </div>
                    <p className="text-noor-muted text-sm">
                        © 2026 تطبيق نور - جميع الحقوق محفوظة
                    </p>
                </div>
            </footer>
        </div>
    );
};

export default Landing;