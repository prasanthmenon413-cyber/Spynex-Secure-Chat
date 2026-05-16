import { create } from 'zustand';

export type SessionStatus = 'idle' | 'authenticating' | 'authenticated' | 'error';

export interface SessionUser {
  id: string;
  handle: string;
  displayName: string;
}

interface SessionState {
  status: SessionStatus;
  user: SessionUser | null;
  error: string | null;

  setUser: (user: SessionUser | null) => void;
  setStatus: (status: SessionStatus) => void;
  setError: (error: string | null) => void;
  reset: () => void;
}

export const useSessionStore = create<SessionState>((set) => ({
  status: 'idle',
  user: null,
  error: null,

  setUser: (user) =>
    set({ user, status: user ? 'authenticated' : 'idle', error: null }),
  setStatus: (status) => set({ status }),
  setError: (error) => set({ error, status: error ? 'error' : 'idle' }),
  reset: () => set({ status: 'idle', user: null, error: null }),
}));
