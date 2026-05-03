import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useAppStore = create(
    persist(
        (set, get) => ({
            theme: 'light',
            language: 'ar',
            location: { lat: null, lng: null, city: null, country: null },

            toggleTheme: () => {
                const newTheme = get().theme === 'light' ? 'dark' : 'light';
                set({ theme: newTheme });
                document.documentElement.setAttribute('data-theme', newTheme);
            },

            setTheme: (theme) => {
                set({ theme });
                document.documentElement.setAttribute('data-theme', theme);
            },

            setLocation: (loc) => set({ location: loc }),

            setLanguage: (lang) => set({ language: lang }),
        }),
        {
            name: 'app-store',
            partialize: (state) => ({ theme: state.theme, language: state.language }),
        }
    )
);

export default useAppStore;