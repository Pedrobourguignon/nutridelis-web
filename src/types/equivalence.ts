import { FoodGroup } from './food';

export interface AnchorPortion {
  group: FoodGroup;
  anchorFoodName: string;
  portionGrams: number;
  macroTargetGrams: number;
}

export interface Substitution {
  foodId: string;
  displayName: string;
  category: string | null;
  foodGroup: FoodGroup | null;
  isFruit: boolean;
  isFodmap: boolean;
  portionGrams: number;
  energyKcal: number;
  protein: number;
  carbohydrate: number;
  lipids: number;
  deltaEnergy: number;
  deltaProtein: number;
  deltaCarb: number;
  deltaFat: number;
  withinTolerance: boolean;
  fodmapWarning: string | null;
}

export interface EquivalenceResult {
  anchorFood: {
    id: string;
    displayName: string;
    foodGroup: FoodGroup | null;
  };
  anchorPortionGrams: number;
  anchorNutrients: {
    energyKcal: number;
    protein: number;
    carbohydrate: number;
    lipids: number;
  };
  substitutions: Substitution[];
}
