import { NavLink } from 'react-router-dom';
import { Home, BookOpen, ScrollText, Clock, Heart, User, CheckCircle, Moon, Sun, LogOut, ChevronLeft } from 'lucide-react';
import useAppStore from '../../store/useAppStore';

const NAV_ITEMS = [
    { path: '/home', label: 'الرئيسية', icon: Home },
    { path: '/quran', label: 'القرآن الكريم', icon: BookOpen },
    { path: '/hadith', label: 'الأحاديث', icon: ScrollText },
    { path: '/prayer', label: 'مواقيت الصلاة', icon: Clock },
    { path: '/azkar', label: 'الأذكار', icon: Heart },
    { path: '/qanit', label: 'قانت', icon: User },
    { path: '/prayer-tracker', label: 'تتبع الصلاة', icon: CheckCircle },
];

const Sidebar = () => {
    const { theme, toggleTheme } = useAppStore();

    return (
        <aside className="fixed top-0 right-0 h-screen w-72 bg-emerald-900 dark:bg-neutral-950 flex flex-col z-50 shadow-2xl transition-colors duration-150" dir="rtl">
            {/* Logo */}
            <div className="flex items-center gap-3 p-6 border-b border-white/10 dark:border-white/5">
                <div className="w-12 h-12 bg-accent rounded-xl flex items-center justify-center shadow-lg">
                    <span className="text-white font-quran font-bold text-2xl">ن</span>
                </div>
                <div>
                    <span className="text-2xl font-quran font-bold text-white tracking-widest">نور</span>
                    <p className="text-l font-quran text-white/100 dark:text-white/80">تطبيق إسلامي شامل</p>
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
                {NAV_ITEMS.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                    >
                        {({ isActive }) => (
                            <div className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${isActive
                                ? 'bg-white/20 text-white font-bold shadow-lg dark:bg-white/15'
                                : 'text-white/80 hover:bg-black/10 hover:text-white dark:text-white/70 dark:hover:bg-white/5'
                                }`}>
                                <item.icon size={20} className={`shrink-0 ${isActive ? 'text-accent' : 'group-hover:text-accent'}`} />
                                <span className="text-base">{item.label}</span>
                                {isActive && <ChevronLeft size={16} className="mr-auto text-accent" />}
                            </div>
                        )}
                    </NavLink>
                ))}
            </nav>

            {/* Bottom Actions */}
            <div className="p-4 border-t border-white/10 dark:border-white/5 space-y-3 bg-emerald-900 dark:bg-neutral-950">
                {/* Theme Toggle */}
                <button
                    onClick={toggleTheme}
                    className="flex items-center gap-3 w-full p-3 rounded-xl bg-white/10 hover:bg-white/20 transition-colors text-white/90 dark:bg-white/5 dark:hover:bg-white/10"
                >
                    {theme === 'dark' ? <Sun size={18} className="text-accent" /> : <Moon size={18} className="text-accent" />}
                    <span className="text-sm">{theme === 'dark' ? 'الوضع النهاري' : 'الوضع الليلي'}</span>
                </button>

                {/* User Profile */}
                <div className="flex items-center justify-between bg-white/10 dark:bg-white/5 rounded-xl p-3">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-accent/30 flex items-center justify-center overflow-hidden border-2 border-accent/50">
                            <User className="text-accent" size={20} />
                        </div>
                        <div>
                            <span className="font-bold text-white text-sm">محمود</span>
                            <p className="text-xs text-white/60">المستخدم</p>
                        </div>
                    </div>
                    <button className="text-white/60 hover:text-red-400 transition-colors p-2">
                        <LogOut size={16} />
                    </button>
                </div>
            </div>
        </aside >
    );
};

export default Sidebar;