import { create } from 'zustand';
import { Role, UserProfile, mockUsers } from '../mocks/users';

export interface GameResult {
  gameId: string;
  gameType: string;
  score: number;
}

interface AppState {
  currentRole: Role | null;
  userProfile: UserProfile | null;
  lastResult: GameResult | null;
  setRole: (role: Role) => void;
  resetRole: () => void;
  setLastResult: (result: GameResult | null) => void;
}

export const useAppStore = create<AppState>((set) => ({
  currentRole: null,
  userProfile: null,
  lastResult: null,
  setRole: (role) => set({ currentRole: role, userProfile: mockUsers[role] }),
  resetRole: () => set({ currentRole: null, userProfile: null, lastResult: null }),
  setLastResult: (result) => set({ lastResult: result }),
}));
