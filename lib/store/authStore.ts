/**
 * Lightweight client-side session for "Sign in with Google".
 *
 * There's no account backend yet — this just decodes the Google ID token in
 * the browser and persists the profile so the header can show who's signed
 * in across page loads. Good enough for personalizing the UI; don't treat it
 * as a trust boundary for anything sensitive.
 */
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

export interface GoogleProfile {
  name: string;
  email: string;
  picture: string;
}

interface AuthState {
  user: GoogleProfile | null;
  signIn: (user: GoogleProfile) => void;
  signOut: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      signIn: (user) => set({ user }),
      signOut: () => set({ user: null }),
    }),
    {
      name: 'homemine-auth',
      storage: createJSONStorage(() => localStorage),
    }
  )
);
