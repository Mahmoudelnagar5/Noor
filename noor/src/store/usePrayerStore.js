import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const getDateKey = (date = new Date()) => date.toISOString().split('T')[0];

const usePrayerStore = create(
    persist(
        (set, get) => ({
            prayerTimes: {},
            tracking: {},
            notifications: {
                fajr: true,
                shuruq: false,
                dhuhr: true,
                asr: true,
                maghrib: true,
                isha: true
            },

            setPrayerTimes: (date, times) => {
                set({
                    prayerTimes: {
                        ...get().prayerTimes,
                        [date]: times
                    }
                });
            },

            getPrayerTimes: (date) => {
                return get().prayerTimes[date] || null;
            },

            markPrayer: (date, prayer, done) => {
                const tracking = { ...get().tracking };
                if (!tracking[date]) {
                    tracking[date] = {};
                }
                tracking[date][prayer] = done;
                set({ tracking });
            },

            isPrayerMarked: (date, prayer) => {
                return get().tracking[date]?.[prayer] || false;
            },

            toggleNotification: (prayer) => {
                set({
                    notifications: {
                        ...get().notifications,
                        [prayer]: !get().notifications[prayer]
                    }
                });
            },

            getStreak: () => {
                const tracking = get().tracking;
                const prayers = ['fajr', 'shuruq', 'dhuhr', 'asr', 'maghrib', 'isha'];
                let streak = 0;
                const today = new Date();

                for (let i = 0; i < 365; i++) {
                    const date = new Date(today);
                    date.setDate(date.getDate() - i);
                    const dateKey = getDateKey(date);

                    const allPrayed = prayers.every(p => tracking[dateKey]?.[p]);
                    if (allPrayed) {
                        streak++;
                    } else if (i > 0) {
                        break;
                    }
                }

                return streak;
            },

            getWeekStats: () => {
                const tracking = get().tracking;
                const prayers = ['fajr', 'shuruq', 'dhuhr', 'asr', 'maghrib', 'isha'];
                const today = new Date();
                let totalPrayers = 0;
                let prayedPrayers = 0;

                for (let i = 0; i < 7; i++) {
                    const date = new Date(today);
                    date.setDate(date.getDate() - i);
                    const dateKey = getDateKey(date);

                    prayers.forEach(p => {
                        totalPrayers++;
                        if (tracking[dateKey]?.[p]) {
                            prayedPrayers++;
                        }
                    });
                }

                return {
                    total: totalPrayers,
                    prayed: prayedPrayers,
                    percentage: totalPrayers > 0 ? (prayedPrayers / totalPrayers) * 100 : 0
                };
            },

            getMonthData: () => {
                const tracking = get().tracking;
                const prayers = ['fajr', 'shuruq', 'dhuhr', 'asr', 'maghrib', 'isha'];
                const today = new Date();
                const year = today.getFullYear();
                const month = today.getMonth();
                const daysInMonth = new Date(year, month + 1, 0).getDate();

                const monthData = [];
                for (let day = 1; day <= daysInMonth; day++) {
                    const date = new Date(year, month, day);
                    const dateKey = getDateKey(date);
                    const dayTracking = tracking[dateKey] || {};

                    const prayed = prayers.filter(p => dayTracking[p]).length;
                    const percentage = (prayed / prayers.length) * 100;

                    monthData.push({
                        day,
                        date: dateKey,
                        prayed,
                        total: prayers.length,
                        percentage
                    });
                }

                return monthData;
            },
        }),
        {
            name: 'prayer-store',
        }
    )
);

export default usePrayerStore;