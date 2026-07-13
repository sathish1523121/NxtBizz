import { create } from 'zustand';

export const useAuthStore = create((set) => ({
  user: JSON.parse(localStorage.getItem('nxtbiz-user') || 'null'),
  token: localStorage.getItem('nxtbiz-token') || null,
  setSession: (session) => {
    localStorage.setItem('nxtbiz-user', JSON.stringify(session.user));
    localStorage.setItem('nxtbiz-token', session.accessToken || session.token);
    set({ user: session.user, token: session.accessToken || session.token });
  },
  clearSession: () => {
    localStorage.removeItem('nxtbiz-user');
    localStorage.removeItem('nxtbiz-token');
    set({ user: null, token: null });
  }
}));
