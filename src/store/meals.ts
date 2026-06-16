import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { createJSONStorage, persist } from 'zustand/middleware';

export type Meal = {
  id: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  createdAt: string;
};

type MealsStore = {
  meals: Meal[];
  addMeal: (meal: Omit<Meal, 'id' | 'createdAt'>) => void;
  deleteMeal: (id: string) => void;
  clearAllMeals: () => void;
};

export const useMealsStore = create<MealsStore>()(
  persist(
    immer(
      (set) => ({
      meals: [],
      addMeal: (meal) =>
        set((state) => {
          state.meals.unshift({
            ...meal,
            id: Date.now().toString(),
            createdAt: new Date().toISOString(),
          });
        }),
      deleteMeal: (id) =>
        set((state) => {
          state.meals = state.meals.filter((meal) => meal.id !== id);
        }),
      clearAllMeals: () =>
        set((state) => {
          state.meals = [];
        }),
    })
  ),
    {
      name: 'macrozone-meals',
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
