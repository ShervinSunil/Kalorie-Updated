// Common foods database for quick selection

export interface Food {
  id: string;
  name: string;
  category: string;
  calories: number; // per 100g or standard serving
  protein: number;
  carbs: number;
  fat: number;
  servingSize: string;
}

export const commonFoods: Food[] = [
  // Proteins
  {
    id: 'chicken-breast',
    name: 'Chicken Breast',
    category: 'Protein',
    calories: 165,
    protein: 31,
    carbs: 0,
    fat: 3.6,
    servingSize: '100g'
  },
  {
    id: 'salmon',
    name: 'Salmon',
    category: 'Protein',
    calories: 208,
    protein: 20,
    carbs: 0,
    fat: 13,
    servingSize: '100g'
  },
  {
    id: 'eggs',
    name: 'Eggs',
    category: 'Protein',
    calories: 155,
    protein: 13,
    carbs: 1.1,
    fat: 11,
    servingSize: '2 large'
  },
  {
    id: 'greek-yogurt',
    name: 'Greek Yogurt',
    category: 'Protein',
    calories: 97,
    protein: 10,
    carbs: 3.6,
    fat: 5,
    servingSize: '100g'
  },
  {
    id: 'tofu',
    name: 'Tofu',
    category: 'Protein',
    calories: 76,
    protein: 8,
    carbs: 1.9,
    fat: 4.8,
    servingSize: '100g'
  },

  // Carbs
  {
    id: 'brown-rice',
    name: 'Brown Rice',
    category: 'Carbs',
    calories: 112,
    protein: 2.6,
    carbs: 24,
    fat: 0.9,
    servingSize: '100g cooked'
  },
  {
    id: 'oats',
    name: 'Oats',
    category: 'Carbs',
    calories: 389,
    protein: 17,
    carbs: 66,
    fat: 7,
    servingSize: '100g dry'
  },
  {
    id: 'whole-wheat-bread',
    name: 'Whole Wheat Bread',
    category: 'Carbs',
    calories: 247,
    protein: 13,
    carbs: 41,
    fat: 3.4,
    servingSize: '100g (3 slices)'
  },
  {
    id: 'sweet-potato',
    name: 'Sweet Potato',
    category: 'Carbs',
    calories: 86,
    protein: 1.6,
    carbs: 20,
    fat: 0.1,
    servingSize: '100g'
  },
  {
    id: 'banana',
    name: 'Banana',
    category: 'Carbs',
    calories: 89,
    protein: 1.1,
    carbs: 23,
    fat: 0.3,
    servingSize: '1 medium'
  },

  // Vegetables
  {
    id: 'broccoli',
    name: 'Broccoli',
    category: 'Vegetables',
    calories: 34,
    protein: 2.8,
    carbs: 7,
    fat: 0.4,
    servingSize: '100g'
  },
  {
    id: 'spinach',
    name: 'Spinach',
    category: 'Vegetables',
    calories: 23,
    protein: 2.9,
    carbs: 3.6,
    fat: 0.4,
    servingSize: '100g'
  },
  {
    id: 'tomato',
    name: 'Tomato',
    category: 'Vegetables',
    calories: 18,
    protein: 0.9,
    carbs: 3.9,
    fat: 0.2,
    servingSize: '1 medium'
  },

  // Fats
  {
    id: 'avocado',
    name: 'Avocado',
    category: 'Fats',
    calories: 160,
    protein: 2,
    carbs: 9,
    fat: 15,
    servingSize: '100g'
  },
  {
    id: 'almonds',
    name: 'Almonds',
    category: 'Fats',
    calories: 579,
    protein: 21,
    carbs: 22,
    fat: 50,
    servingSize: '100g'
  },
  {
    id: 'olive-oil',
    name: 'Olive Oil',
    category: 'Fats',
    calories: 119,
    protein: 0,
    carbs: 0,
    fat: 13.5,
    servingSize: '1 tbsp'
  },
  {
    id: 'peanut-butter',
    name: 'Peanut Butter',
    category: 'Fats',
    calories: 588,
    protein: 25,
    carbs: 20,
    fat: 50,
    servingSize: '100g'
  },

  // Snacks
  {
    id: 'protein-bar',
    name: 'Protein Bar',
    category: 'Snacks',
    calories: 200,
    protein: 20,
    carbs: 25,
    fat: 6,
    servingSize: '1 bar'
  },
  {
    id: 'apple',
    name: 'Apple',
    category: 'Snacks',
    calories: 52,
    protein: 0.3,
    carbs: 14,
    fat: 0.2,
    servingSize: '1 medium'
  }
];

export const foodCategories = [
  'All',
  'Protein',
  'Carbs',
  'Vegetables',
  'Fats',
  'Snacks'
];
