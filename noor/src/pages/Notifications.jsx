import { useState } from 'react';
import { Bell, CheckCircle, Clock, BookOpen, CircleHelp } from 'lucide-react';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';

const MOCK_NOTIFICATIONS = [
    { id: 1, type: 'prayer', title: 'حان وقت صلاة الظهر', message: 'حان الآن وقت صلاة الظهر في منطقتك', time: '12:30 م', read: false, icon: Clock },
    { id: 2, type: 'azkar', title: 'أذكار الصباح', message: 'لا تنس أذكار الصباح لتبدأ يومك بذكر الله', time: '6:00 ص', read: false, icon: CircleHelp },
    { id: 3, type: 'quran', title: 'وردك اليومي', message: 'أكمل قراءة وردك اليومي من القرآن الكريم', time: 'أمس', read: true, icon: BookOpen },
    { id: 4, type: 'prayer', title: 'صلاة العصر', message: 'تبقى 30 دقيقة على صلاة العصر', time: '3:30 م', read: true, icon: Clock },
    { id: 5, type: 'general', title: 'حديث اليوم', message: 'اقرأ حديث اليوم الجديد', time: 'أمس', read: true, icon: Bell },
];

const Notifications = () => {
    const [filter, setFilter] = useState('all');
    const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS);

    const filters = [
        { id: 'all', label: 'الجميع' },
        { id: 'prayer', label: 'الصلاة' },
        { id: 'azkar', label: 'الأذكار' },
        { id: 'quran', label: 'القرآن' },
    ];

    const filteredNotifications = filter === 'all'
        ? notifications
        : notifications.filter(n => n.type === filter);

    const unreadCount = notifications.filter(n => !n.read).length;

    const markAllRead = () => {
        setNotifications(notifications.map(n => ({ ...n, read: true })));
    };

    return (
        <div className="p-4 max-w-4xl mx-auto space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold text-primary">التنبيهات</h1>
                {unreadCount > 0 && (
                    <button onClick={markAllRead} className="text-sm text-primary hover:underline">
                        تحديد الكل كمقروء
                    </button>
                )}
            </div>

            {/* Filters */}
            <div className="flex gap-2 overflow-x-auto">
                {filters.map((f) => (
                    <button
                        key={f.id}
                        onClick={() => setFilter(f.id)}
                        className={`px-4 py-2 rounded-btn font-medium whitespace-nowrap transition-colors ${filter === f.id
                                ? 'bg-primary text-white'
                                : 'bg-noor-card hover:bg-noor-bg-secondary'
                            }`}
                    >
                        {f.label}
                    </button>
                ))}
            </div>

            {/* Notifications list */}
            <div className="space-y-3">
                {filteredNotifications.map((notification) => (
                    <Card key={notification.id} className={!notification.read ? 'border-primary/30' : ''}>
                        <div className="flex items-start gap-3">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${!notification.read ? 'bg-primary/10' : 'bg-noor-bg-secondary'
                                }`}>
                                <notification.icon size={20} className={!notification.read ? 'text-primary' : 'text-noor-muted'} />
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex items-start justify-between gap-2">
                                    <h3 className={`font-medium ${!notification.read ? 'text-primary' : ''}`}>
                                        {notification.title}
                                    </h3>
                                    {!notification.read && (
                                        <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0 mt-2"></div>
                                    )}
                                </div>
                                <p className="text-sm text-noor-muted mt-1">{notification.message}</p>
                                <p className="text-xs text-noor-muted mt-2">{notification.time}</p>
                            </div>
                        </div>
                    </Card>
                ))}

                {filteredNotifications.length === 0 && (
                    <div className="text-center py-8 text-noor-muted">
                        <Bell size={48} className="mx-auto mb-3 opacity-50" />
                        <p>لا توجد تنبيهات</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Notifications;