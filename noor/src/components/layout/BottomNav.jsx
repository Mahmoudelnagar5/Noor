import { NavLink } from 'react-router-dom';
import { Home, BookOpen, Clock, MoreHorizontal } from 'lucide-react';

const BottomNav = () => {
    const navItems = [
        { path: '/home', label: 'الرئيسية', icon: Home },
        { path: '/quran', label: 'القرآن', icon: BookOpen },
        { path: '/prayer', label: 'الصلاة', icon: Clock },
        { path: '/more', label: 'المزيد', icon: MoreHorizontal },
    ];

    return (
        <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-noor-card border-t border-noor-border z-40 safe-area-bottom">
            <div className="flex items-center justify-around py-2">
                {navItems.map((item, index) => {
                    // Center button (mosque)
                    if (index === 2) {
                        return (
                            <div key="center" className="relative -top-5">
                                <NavLink
                                    to="/prayer"
                                    className={({ isActive }) =>
                                        `w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-all ${isActive
                                            ? 'bg-primary text-white'
                                            : 'bg-gradient-to-br from-primary to-primary-light text-white'
                                        }`
                                    }
                                >
                                    <span className="text-2xl">🕌</span>
                                </NavLink>
                            </div>
                        );
                    }

                    return (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) =>
                                `flex flex-col items-center gap-1 px-3 py-2 rounded-btn transition-colors ${isActive ? 'text-primary' : 'text-noor-muted'
                                }`
                            }
                        >
                            <item.icon size={22} />
                            <span className="text-xs font-medium">{item.label}</span>
                        </NavLink>
                    );
                })}
            </div>
        </nav>
    );
};

export default BottomNav;