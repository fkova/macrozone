import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';

export type Goals = {
  calories: string;
};

type ProfileStore = {
  goals: Goals;
  actions: {
    setGoal: (key: keyof Goals, value: string) => void;
  }
};

const useProfileStore = create<ProfileStore>()(
  persist(
    immer((set) => ({
      goals: {
        calories: '2000',
      },
      actions: {
        setGoal: (key, value) =>
          set((state) => {
            state.goals[key] = value;
          }),
      }

    }))
    ,
    {
      name: 'macrozone-goals',
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);

export const useGoals = () => useProfileStore((state) => state.goals);
export const useProfileActions = () => useProfileStore((state) => state.actions);