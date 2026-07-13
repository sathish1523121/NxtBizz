import { create } from 'zustand';

export const useUIStore = create((set) => ({
  sidebarExpanded: true,
  theme: localStorage.getItem('nxtbiz-theme') || 'dark',
  language: 'en',
  toggleSidebar: () => set((state) => ({ sidebarExpanded: !state.sidebarExpanded })),
  setTheme: (theme) => {
    localStorage.setItem('nxtbiz-theme', theme);
    document.documentElement.classList.toggle('dark', theme === 'dark');
    set({ theme });
  },
  setLanguage: (language) => set({ language })
}));
