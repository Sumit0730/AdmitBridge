import { create } from 'zustand';
import { UserRole, Institute } from './types';

interface AppState {
  role: UserRole | null;
  setRole: (role: UserRole | null) => void;
  currentInstitute: Institute | null;
  setCurrentInstitute: (inst: Institute | null) => void;
}

export const useAppStore = create<AppState>((set) => ({
  role: null,
  setRole: (role) => set({ role }),
  currentInstitute: null,
  setCurrentInstitute: (currentInstitute) => set({ currentInstitute }),
}));
