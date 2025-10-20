// Calorie and macro calculation utilities

interface CalorieCalculationParams {
  weight: number; // kg
  height: number; // cm
  age: number;
  activityLevel: 'sedentary' | 'light' | 'moderate' | 'active' | 'very-active';
}

// Activity multipliers for TDEE
const activityMultipliers = {
  'sedentary': 1.2,
  'light': 1.375,
  'moderate': 1.55,
  'active': 1.725,
  'very-active': 1.9
};

// Calculate BMR using Mifflin-St Jeor Equation
export const calculateBMR = (weight: number, height: number, age: number): number => {
  // Using average of male and female formulas for simplicity
  // Male: 10 * weight + 6.25 * height - 5 * age + 5
  // Female: 10 * weight + 6.25 * height - 5 * age - 161
  return Math.round(10 * weight + 6.25 * height - 5 * age - 78);
};

// Calculate TDEE (Total Daily Energy Expenditure)
export const calculateTDEE = (params: CalorieCalculationParams): number => {
  const bmr = calculateBMR(params.weight, params.height, params.age);
  return Math.round(bmr * activityMultipliers[params.activityLevel]);
};

// Goal type definition
export type GoalType = 'extreme-loss' | 'loss' | 'mild-loss' | 'maintain' | 'gain' | 'bulk' | 'custom';

// Calculate target calories based on goal
export const calculateTargetCalories = (
  tdee: number,
  goal: GoalType,
  customWeeklyChange?: number
): number => {
  // 1 kg fat = ~7700 calories
  // Weekly deficit/surplus needed
  const calorieAdjustments = {
    'extreme-loss': -1100, // ~1kg per week
    'loss': -770, // ~0.7kg per week
    'mild-loss': -385, // ~0.35kg per week
    'maintain': 0,
    'gain': 330, // ~0.3kg per week
    'bulk': 550, // ~0.5kg per week
    'custom': customWeeklyChange ? (customWeeklyChange * 7700) / 7 : 0
  };

  return Math.round(tdee + calorieAdjustments[goal]);
};

// Calculate macro targets
export const calculateMacros = (targetCalories: number, goal: string) => {
  let proteinRatio = 0.3;
  let fatRatio = 0.25;
  let carbRatio = 0.45;

  // Adjust ratios based on goal
  if (goal.includes('loss')) {
    proteinRatio = 0.35; // Higher protein for muscle preservation
    fatRatio = 0.25;
    carbRatio = 0.4;
  } else if (goal.includes('bulk') || goal === 'gain') {
    proteinRatio = 0.25;
    fatRatio = 0.25;
    carbRatio = 0.5; // More carbs for energy
  }

  return {
    protein: Math.round((targetCalories * proteinRatio) / 4), // 4 cal per gram
    carbs: Math.round((targetCalories * carbRatio) / 4), // 4 cal per gram
    fat: Math.round((targetCalories * fatRatio) / 9) // 9 cal per gram
  };
};

// Goal configurations with descriptions
export const goalConfigs: Array<{
  id: Exclude<GoalType, 'custom'>;
  name: string;
  description: string;
  weeklyChange: number;
}> = [
  {
    id: 'extreme-loss',
    name: 'Extreme Weight Loss',
    description: '~1.0 kg per week',
    weeklyChange: -1.0
  },
  {
    id: 'loss',
    name: 'Weight Loss',
    description: '~0.7 kg per week',
    weeklyChange: -0.7
  },
  {
    id: 'mild-loss',
    name: 'Mild Weight Loss',
    description: '~0.35 kg per week',
    weeklyChange: -0.35
  },
  {
    id: 'maintain',
    name: 'Maintain Weight',
    description: 'Stay at current weight',
    weeklyChange: 0
  },
  {
    id: 'gain',
    name: 'Weight Gain',
    description: '~0.3 kg per week',
    weeklyChange: 0.3
  },
  {
    id: 'bulk',
    name: 'Bulk',
    description: '~0.5 kg per week',
    weeklyChange: 0.5
  }
];
