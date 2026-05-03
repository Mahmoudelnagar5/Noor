import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const getTodayKey = () => new Date().toDateString();

const useAzkarStore = create(
    persist(
        (set, get) => ({
            dailyProgress: {},

            getTodayProgress: (categoryId) => {
                const today = getTodayKey();
                const progress = get().dailyProgress[today] || {};
                return progress[categoryId] || {};
            },

            incrementCount: (categoryId, zikrIndex) => {
                const today = getTodayKey();
                const dailyProgress = { ...get().dailyProgress };

                if (!dailyProgress[today]) {
                    dailyProgress[today] = {};
                }
                if (!dailyProgress[today][categoryId]) {
                    dailyProgress[today][categoryId] = {};
                }

                const currentCount = dailyProgress[today][categoryId][zikrIndex] || 0;
                dailyProgress[today][categoryId][zikrIndex] = currentCount + 1;

                set({ dailyProgress });
            },

            resetZikr: (categoryId, zikrIndex) => {
                const today = getTodayKey();
                const dailyProgress = { ...get().dailyProgress };

                if (dailyProgress[today]?.[categoryId]) {
                    dailyProgress[today][categoryId][zikrIndex] = 0;
                    set({ dailyProgress });
                }
            },

            resetDaily: () => {
                // Called when date changes - old data will naturally be ignored
                // since we key by date string
            },

            getCategoryProgress: (categoryId, totalZikr) => {
                const todayProgress = get().getTodayProgress(categoryId);
                let completed = 0;

                for (let i = 0; i < totalZikr; i++) {
                    if (todayProgress[i] && todayProgress[i] > 0) {
                        completed++;
                    }
                }

                return { completed, total: totalZikr, percentage: (completed / totalZikr) * 100 };
            },
        }),
        {
            name: 'azkar-store',
        }
    )
);

export default useAzkarStore;