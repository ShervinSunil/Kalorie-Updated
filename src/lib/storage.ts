// Local storage utilities for app data persistence

import { GoalType } from './calculations';

export interface UserProfile {
  height: number; // in cm
  weight: number; // in kg
  age: number;
  activityLevel: 'sedentary' | 'light' | 'moderate' | 'active' | 'very-active';
  goal: GoalType;
  customWeeklyChange?: number; // kg per week for custom goal
  targetCalories: number;
  targetProtein: number;
  targetCarbs: number;
  targetFat: number;
  onboarded: boolean;
}

export interface FoodEntry {
  id: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  timestamp: number;
  date: string; // YYYY-MM-DD format
}

export interface CustomMeal {
  id: string;
  name: string;
  foods: FoodEntry[];
  totalCalories: number;
  totalProtein: number;
  totalCarbs: number;
  totalFat: number;
}

const PROFILE_KEY = 'calorie_tracker_profile';
const FOOD_LOG_KEY = 'calorie_tracker_food_log';
const MEALS_KEY = 'calorie_tracker_meals';

export const storage = {
  // Profile management
  getProfile(): UserProfile | null {
    const data = localStorage.getItem(PROFILE_KEY);
    return data ? JSON.parse(data) : null;
  },

  saveProfile(profile: UserProfile): void {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
  },

  clearProfile(): void {
    localStorage.removeItem(PROFILE_KEY);
  },

  // Food log management
  getFoodLog(): FoodEntry[] {
    const data = localStorage.getItem(FOOD_LOG_KEY);
    return data ? JSON.parse(data) : [];
  },

  addFoodEntry(entry: FoodEntry): void {
    const log = this.getFoodLog();
    log.push(entry);
    localStorage.setItem(FOOD_LOG_KEY, JSON.stringify(log));
  },

  removeFoodEntry(id: string): void {
    const log = this.getFoodLog().filter(entry => entry.id !== id);
    localStorage.setItem(FOOD_LOG_KEY, JSON.stringify(log));
  },

  getTodaysFoodLog(): FoodEntry[] {
    const today = new Date().toISOString().split('T')[0];
    return this.getFoodLog().filter(entry => entry.date === today);
  },

  // Custom meals management
  getMeals(): CustomMeal[] {
    const data = localStorage.getItem(MEALS_KEY);
    return data ? JSON.parse(data) : [];
  },

  addMeal(meal: CustomMeal): void {
    const meals = this.getMeals();
    meals.push(meal);
    localStorage.setItem(MEALS_KEY, JSON.stringify(meals));
  },

  removeMeal(id: string): void {
    const meals = this.getMeals().filter(meal => meal.id !== id);
    localStorage.setItem(MEALS_KEY, JSON.stringify(meals));
  },

  updateMeal(id: string, updatedMeal: CustomMeal): void {
    const meals = this.getMeals().map(meal => 
      meal.id === id ? updatedMeal : meal
    );
    localStorage.setItem(MEALS_KEY, JSON.stringify(meals));
  }
};
