export type TabType = 'home' | 'lookup' | 'bmi' | 'water' | 'learn' | 'calorie';

export interface Symptom {
  id: string;
  name: string;
  description: string;
  icon: string;
  foodsToEat: string[];
  foodsToAvoid: string[];
  tips: string[];
}

export interface EducationCard {
  id: string;
  title: string;
  dateRange: string;
  image: string;
  summary: string;
  details: string[];
  tag: string;
}

export interface UserStats {
  age: number;
  gender: 'male' | 'female';
  height: number; // cm
  weight: number; // kg
}

export interface FoodItem {
  id: string;
  name: string;
  serving: string;
  calories: number;
  category: 'Cơm & Tinh bột' | 'Món mặn & Đạm' | 'Rau & Canh' | 'Trái cây' | 'Đồ uống & Khác';
}

export type MealItem = FoodItem & { quantity: number };