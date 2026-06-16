import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';

export type Goals = {
  calories: string;
};

type ProfileStore = {
  goals: Goals;
  setGoal: (key: keyof Goals, value: string) => void;
};

export const useGoalsStore = create<ProfileStore>()(
  persist(
    immer((set) => ({
      goals: {
        calories: '2000',
      },
      setGoal: (key, value) =>
        set((state) => {
          state.goals[key] = value;
        }),
    }))
    ,
    {
      name: 'macrozone-goals',
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
