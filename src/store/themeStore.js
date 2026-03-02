import { create } from 'zustand';

const useThemeStore = create((set) => ({
    theme: 'winter', // default to winter
    setTheme: (theme) => set({ theme }),
    toggleTheme: () => set((state) => ({ theme: state.theme === 'winter' ? 'summer' : 'winter' })),
}));

export default useThemeStore;
